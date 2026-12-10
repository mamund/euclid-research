const link = (rel, href) => ({rel:[rel],href});
export const root = () => ({class:['task-management'],title:'Task management API',properties:{description:'List, read and create tasks'},links:[link('self','/'),link('collection','/tasks')]});
export const task = t => ({class:['task'],properties:t,links:[link('self',`/tasks/${t.id}`),link('collection','/tasks')]});
export const collection = tasks => ({class:['task-collection'],title:'Tasks',entities:tasks.map(t=>({...task(t),rel:['item']})),links:[link('self','/tasks'),link('up','/')],actions:[{name:'create-task',title:'Create a task',method:'POST',href:'/tasks',type:'application/json',fields:[{name:'title',type:'text',title:'Task title (required)'},{name:'description',type:'text',title:'Description (optional)'}]}]});
