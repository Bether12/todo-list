export class Todo{
    #id = crypto.randomUUID();

    constructor(title, description, dueDate, priority, notes, checklist){
        this.done = false;
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.checklist = checklist;
    }
    getId(){
        return this.#id;
    }
}