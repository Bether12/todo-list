import { Todo } from "./todo.js";

export class Collection{
    constructor(){
        this.list =[{name: "Default list", todos: []}];
    }
    addList(name){
        if(name.trim().length === 0){
            throw Error("List name cannot be empty");
        }else{
            this.list.push({name: name, todos: []});
        }
    }
    deleteList(name){
        this.list = this.list.filter(a=> a.name !== name);
    }
    addTodo(listName,title, description, dueDate, priority, notes){
        if(title.trim().length === 0 || dueDate.trim().length === 0 || priority.trim().length === 0){
            throw Error("Mandatory task fields cannot be empty");
        }else{
            for(let list of this.list){
                if(list.name === listName){
                    list.todos.push(new Todo(title, description, dueDate, priority, notes))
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
            }else{
                todo[whatToEdit] = value;
            }
        }
    }
    toggleDoneTodo(listName, title){
        for(let list of this.list){
            if(list.name === listName){
                for(let todo of list.todos){
                    if(todo.title === title){
                        todo.done = todo.done ? false : true;
                    }
                }
            }
        }
    }
    deleteTodo(listName, title){
        for(let list of this.list){
            if(list.name === listName){
                list.todos = list.todos.filter(todo => todo.title !== title);
            }
        }
    }

    addSubTask(listName, todoTitle, description){
        if(description.trim().length === 0){
            return;
        }
       this.list.find(list => list.name === listName).todos.find(todo => todo.title === todoTitle).addSubTask(description);
    }

    editSubTask(listName, todoTitle, id, newDescription){
        if(newDescription.trim().length === 0){
            return;
        }
        this.list.find(list => list.name === listName).todos.find(todo => todo.title === todoTitle).editSubTask(id, newDescription);
    }

    toggleSubTask(listName, todoTitle, id){
        this.list.find(list => list.name === listName).todos.find(todo => todo.title === todoTitle).toggleSubTask(id);
    }

    deleteSubTask(listName, todoTitle, id){
        this.list.find(list => list.name === listName).todos.find(todo => todo.title === todoTitle).deleteSubTask(id);
    }
}