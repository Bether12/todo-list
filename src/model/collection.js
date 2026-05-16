import { Todo } from "./todo.js";

export class Collection{
    constructor(){
        //Browser storage availability assessment
        if(this.storageAvailable('localStorage')){
            if(localStorage.getItem('list')){
                const listToConvert = JSON.parse(localStorage.getItem('list'));
                this.list = [];
                for(let listObj of listToConvert){
                    const listHolder = {name: listObj.name, todos: []};
                    for(let todo of listObj.todos){
                        const newTodo = new Todo(todo.title, todo.description, todo.dueDate, todo.priority);
                        newTodo.done = todo.done;
                        newTodo.checklist = todo.checklist;
                        newTodo.id = todo.id;
                        listHolder.todos.push(newTodo);
                    }
                    this.list.push(listHolder);
                }
            }else{
                this.list =[{name: "Default list", todos: []}];
            }
        }else{
            window.alert("Local storage unavailable, the app cannot save data permanently in the browser");
        }
    }
    addList(name){
        if(name.trim().length === 0){
            window.alert('List name cannot be empty');
            return;
        }else if(this.list.find(list => list.name === name)){
            window.alert(`List name ${name} already exists`);
            return;
        }else{
            this.list.push({name: name, todos: []});
            this.saveToStorage();
        }
    }
    deleteList(name){
        this.list = this.list.filter(a=> a.name !== name);
        this.saveToStorage();
    }
    addTodo(listName,title, description, dueDate, priority, notes){
        if(title.trim().length === 0 || dueDate.trim().length === 0 || priority.trim().length === 0){
            window.alert('Mandatory task fields cannot be empty');
            return;
        }else{
            for(let list of this.list){
                if(list.name === listName){
                    list.todos.push(new Todo(title, description, dueDate, priority, notes));
                    this.saveToStorage();
                }
            }
        }
    }
    editTodo(listName, title, whatToEdit, value){
        if((whatToEdit === 'title' || whatToEdit === 'dueDate' || whatToEdit === 'priority') && value === ''){
            return;
        }else{
            const todo = this.list.find(elem => elem.name === listName).todos.find(elemn => elemn.title === title);
            if(whatToEdit === 'description' && value.trim().length === 0){
                todo[whatToEdit] = '. . . ';
                this.saveToStorage();
            }else{
                todo[whatToEdit] = value;
                this.saveToStorage();
            }
        }
    }
    toggleDoneTodo(listName, title){
        for(let list of this.list){
            if(list.name === listName){
                for(let todo of list.todos){
                    if(todo.title === title){
                        todo.done = todo.done ? false : true;
                        this.saveToStorage();
                    }
                }
            }
        }
    }
    deleteTodo(listName, title){
        for(let list of this.list){
            if(list.name === listName){
                list.todos = list.todos.filter(todo => todo.title !== title);
                this.saveToStorage();
            }
        }
    }

    addSubTask(listName, todoTitle, description){
        if(description.trim().length === 0){
            return;
        }
       this.list.find(list => list.name === listName).todos.find(todo => todo.title === todoTitle).addSubTask(description);
       this.saveToStorage();
    }

    editSubTask(listName, todoTitle, id, newDescription){
        if(newDescription.trim().length === 0){
            return;
        }
        this.list.find(list => list.name === listName).todos.find(todo => todo.title === todoTitle).editSubTask(id, newDescription);
        this.saveToStorage();
    }

    toggleSubTask(listName, todoTitle, id){
        this.list.find(list => list.name === listName).todos.find(todo => todo.title === todoTitle).toggleSubTask(id);
        this.saveToStorage();
    }

    deleteSubTask(listName, todoTitle, id){
        this.list.find(list => list.name === listName).todos.find(todo => todo.title === todoTitle).deleteSubTask(id);
        this.saveToStorage();
    }

    //Function for detecting availability of localStorage, provided by MDN
    storageAvailable(type) {
        let storage;
        try {
            storage = window[type];
            const x = "__storage_test__";
            storage.setItem(x, x);
            storage.removeItem(x);
            return true;
        } catch (e) {
            return (
            e instanceof DOMException &&
            e.name === "QuotaExceededError" &&
            // acknowledge QuotaExceededError only if there's something already stored
            storage &&
            storage.length !== 0
            );
        }
    }

    //Function for saving data in localStorage
    saveToStorage(){
        localStorage.setItem('list', JSON.stringify(this.list));
    }
}