export class Todo{
    #id = crypto.randomUUID();

    constructor(title, description, dueDate, priority, notes){
        this.done = false;
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.checklist = [];
    }
    getId(){
        return this.#id;
    }

    addSubTask(description){
        this.checklist.push({
            id: crypto.randomUUID(), 
            description: description,
            done: false 
        })
    }

    editSubTask(id, newDescription){
        const subTask = this.checklist.find(a => a.id === id);
        subTask.description = newDescription;
    }

    toggleSubTask(id){
        const subTask = this.checklist.find(a => a.id === id);
        subTask.done = subTask.done === true? false : true;
        console.log(subTask.done);
    }

    deleteSubTask(id){
        this.checklist = this.checklist.filter(a => a.id !== id);
    }
}