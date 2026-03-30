import { Todo } from "./todo.js";

export class Collection{
    constructor(){
        this.list =[{name: "Default list", todos: []}];
    }
    addList(name){
        this.list.push({name: name, todos: []});
    }
    deleteList(name){
        this.list = this.list.filter(a=> a.name !== name);
    }
    addTodo(listName,title, description, dueDate, priority, notes, checklist){
        for(let list of this.list){
            if(list.name === listName){
                list.todos.push(new Todo(title, description, dueDate, priority, notes, checklist))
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