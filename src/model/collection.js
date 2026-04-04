import { Todo } from "./todo.js";

export class Collection{
    constructor(){
        this.list =[{name: "Default list", todos: []}];
    }
    addList(name){
        if(name === ""){
            throw Error("List name cannot be empty");
        }else{
            this.list.push({name: name, todos: []});
        }
    }
    deleteList(name){
        this.list = this.list.filter(a=> a.name !== name);
    }
    addTodo(listName,title, description, dueDate, priority, notes, checklist){
        if(title === "" || dueDate === "" || priority === ""){
            throw Error("Mandatory task fields cannot be empty");
        }else{
            for(let list of this.list){
                if(list.name === listName){
                    list.todos.push(new Todo(title, description, dueDate, priority, notes, checklist))
                }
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
}