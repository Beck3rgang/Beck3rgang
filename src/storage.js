(function(global){
  const STORAGE_KEY = 'todo.tasks.v1';

  function uid(){
    return String(Date.now().toString(36) + Math.random().toString(36).slice(2,8));
  }

  function createTask(title, { due=null, reminder=null }={}) {
    return {
      id: uid(),
      title: String(title || '').trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate: due ? new Date(due).toISOString() : null,
      reminderAt: reminder ? new Date(reminder).toISOString() : null
    };
  }

  function loadTasks() {
    try {
      if (typeof localStorage === 'undefined') return [];
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error('loadTasks error', e);
      return [];
    }
  }

  function saveTasks(tasks) {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('saveTasks error', e);
    }
  }

  function reorder(tasks, fromIndex, toIndex){
    const arr = tasks.slice();
    const [item] = arr.splice(fromIndex, 1);
    arr.splice(toIndex, 0, item);
    return arr;
  }

  const StorageAPI = { STORAGE_KEY, uid, createTask, loadTasks, saveTasks, reorder };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageAPI;
  } else {
    global.StorageAPI = StorageAPI;
  }
})(this);