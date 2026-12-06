const databaseName = 'ma-kai-blog-editor';
const drafts = 'drafts';
const summaries = 'draft-summaries';

function summarize({id, title, path, updatedAt}) {
  return {id, title, published: Boolean(path), updatedAt};
}

function transaction(database, stores, mode, action) {
  return new Promise((resolve, reject) => {
    const tx = database.transaction(stores, mode);
    tx.onabort = () => reject(new Error(tx.error?.name === 'QuotaExceededError'
      ? '此浏览器的草稿存储空间不足，请导出草稿备份。'
      : '草稿操作失败，请导出草稿备份。'));
    const request = action(tx);
    tx.oncomplete = () => resolve(request?.result);
  });
}

export function openDraftStore() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 2);
    let blocked = false;

    request.onupgradeneeded = ({oldVersion}) => {
      const database = request.result;
      const index = database.createObjectStore(summaries, {keyPath: 'id'});
      if (oldVersion === 0) {
        database.createObjectStore(drafts, {keyPath: 'id'});
        return;
      }

      // Backfill the list from existing drafts during the atomic upgrade.
      const cursorRequest = request.transaction.objectStore(drafts).openCursor();
      cursorRequest.onsuccess = () => {
        const cursor = cursorRequest.result;
        if (!cursor) return;
        index.put(summarize(cursor.value));
        cursor.continue();
      };
    };

    request.onblocked = () => {
      blocked = true;
      reject(new Error('草稿箱正在升级，请保存正在编辑的内容，关闭其他写博客标签页后刷新。'));
    };
    request.onerror = () => reject(new Error('无法打开浏览器草稿箱，请使用导出草稿备份。'));
    request.onsuccess = () => {
      const database = request.result;
      if (blocked) {
        database.close();
        return;
      }
      database.onversionchange = () => database.close();
      resolve({
        get: (id) => transaction(database, drafts, 'readonly', tx => tx.objectStore(drafts).get(id)),
        list: () => transaction(database, summaries, 'readonly', tx => tx.objectStore(summaries).getAll()),
        save: (draft) => transaction(database, [drafts, summaries], 'readwrite', tx => {
          tx.objectStore(drafts).put(draft);
          tx.objectStore(summaries).put(summarize(draft));
        }),
      });
    };
  });
}
