export const eventMaster = function(collection){
    function addListEventListener(element, container, refresher){
        element.addEventListener('click',(e)=>{
            const dialog = document.createElement('dialog');

            //Dialog components
            const form = document.createElement('form');
            form.action='dialog';
            const label = document.createElement('label');
            label.textContent = 'List name:';
            label.htmlFor = 'name_input';
            const input = document.createElement('input');
            input.id = 'name_input';
            input.placeholder = 'My List';
            input.minLength = 2;
            input.name = 'name_input';
            input.required = true;
            const formBtn = document.createElement('button');
            formBtn.type='submit';
            formBtn.textContent = 'Add';

            //Dialog-closing event
            formBtn.addEventListener('click', (e)=>{
                e.preventDefault();
                collection.addList(input.value);
                refresher();
                dialog.close();
            });

            form.appendChild(label);
            form.appendChild(input);
            form.appendChild(formBtn);
            dialog.appendChild(form);
            container.appendChild(dialog);
            dialog.showModal();
        });
    };

    function nameEventListener(element, container, list_card, tableHead, list_iter, refresh_lists){
        element.addEventListener('click', (e)=>{
            list_card.style.height = '100%';
                
            const children = e.target.children;
            if(children.namedItem('add_task')){
                return;
            }

            const headRow = document.createElement('tr');
            headRow.id = 'head_row';
            const tableStatus = document.createElement('th');
            tableStatus.textContent = 'Status';
            tableStatus.scope = 'column';
            const tableName = document.createElement('th');
            tableName.textContent = 'Name';
            tableName.scope = 'column';
            const tableDescription = document.createElement('th');
            tableDescription.textContent = 'Description';
            tableDescription.scope = 'column';
            const tableDueDate = document.createElement('th');
            tableDueDate.textContent = 'Due Date';
            tableDueDate.scope = 'column';

            headRow.appendChild(tableStatus);
            headRow.appendChild(tableName)
            headRow.appendChild(tableDescription);
            headRow.appendChild(tableDueDate);
            tableHead.appendChild(headRow);

            const taskBtn = document.createElement('button');
            taskBtn.name = 'add_task';
            taskBtn.className = 'add_task';
            taskBtn.textContent = 'Add Task';
            element.appendChild(taskBtn);

            //Task adding button click event handler
            taskBtn.addEventListener('click', (e)=>{
                e.stopPropagation();
                const taskDialog = document.createElement('dialog');
                const taskForm = document.createElement('form');
                taskForm.action='dialog';

                //name input
                const taskNameLabel = document.createElement('label');
                taskNameLabel.htmlFor = 'task_name_input';
                taskNameLabel.textContent = 'Task name:';
                const taskNameInput = document.createElement('input');
                taskNameInput.id = 'task_name_input';
                taskNameInput.placeholder = 'My Task';
                taskNameInput.minLength = 2;
                taskNameInput.required = true;

                //description input
                const taskDescripLabel = document.createElement('label');
                taskDescripLabel.htmlFor = 'task_descrip_input';
                taskDescripLabel.textContent = 'Task description:';
                const taskDescripInput = document.createElement('input');
                taskDescripInput.id = 'task_descrip_input';
                taskDescripInput.placeholder = 'My task is awesome';
                    
                //due date input
                const taskDateLabel = document.createElement('label');
                taskDateLabel.htmlFor = 'task_date_input';
                taskDateLabel.textContent = 'Due Date:';
                const taskDateInput = document.createElement('input');
                taskDateInput.id = 'task_date_input';
                taskDateInput.type = 'datetime-local';
                taskDateInput.required = true;
                const currentDate = new Date();
                    
                //priority input
                const taskPrLabel = document.createElement('label');
                taskPrLabel.htmlFor = 'task_pr_input';
                taskPrLabel.textContent = 'Priority Level:';
                const taskPrInput = document.createElement('select');
                taskPrInput.id = 'task_pr_input';
                taskPrInput.required = true;
                const highOpt = document.createElement('option');
                highOpt.textContent = 'High';
                highOpt.value = 'high';
                const mediumOpt = document.createElement('option');
                mediumOpt.textContent = 'Medium';
                mediumOpt.value = 'medium';
                const lowOpt = document.createElement('option');
                lowOpt.textContent = 'Low';
                lowOpt.value = 'low';

                const btn = document.createElement('button');
                btn.type = 'submit';
                btn.textContent = 'Add Task';
                btn.addEventListener('click', (e)=>{
                    e.preventDefault();
                    collection.addTodo(list_iter.name, 
                        taskNameInput.value, 
                        taskDescripInput.value,
                        taskDateInput.value,
                        taskPrInput.value,
                        undefined,
                        undefined
                    );
                    taskDialog.close();
                    refresh_lists();
                });

                taskForm.appendChild(taskNameLabel);
                taskForm.appendChild(taskNameInput);
                taskForm.appendChild(taskDescripLabel);
                taskForm.appendChild(taskDescripInput);
                taskForm.appendChild(taskDateLabel);
                taskForm.appendChild(taskDateInput);
                taskForm.appendChild(taskPrLabel);
                taskPrInput.appendChild(highOpt);
                taskPrInput.appendChild(mediumOpt);
                taskPrInput.appendChild(lowOpt);
                taskForm.appendChild(taskPrInput);
                taskForm.appendChild(btn);
                taskDialog.appendChild(taskForm);
                container.appendChild(taskDialog);
                taskDialog.showModal();
            });

            const deleteListBtn = document.createElement('button');
            deleteListBtn.id = 'delete_list';
            deleteListBtn.textContent = 'Delete List';
            element.appendChild(deleteListBtn);
            deleteListBtn.addEventListener('click', (e)=>{
                e.stopPropagation();
                collection.deleteList(list_iter.name);
                for(let child of container.children){
                    console.log(child.children.namedItem('name').children);
                    console.log();
                    if(child.children.namedItem('name').dataset.name === list_iter.name){
                        child.remove();
                    }
                }
                //refresh_lists();
            });
        });

        //Reverse operation for list name click
        element.addEventListener('dblclick', (e)=>{
            list_card.style.height = 'auto';
            element.removeChild(element.children.namedItem('add_task'));
            element.removeChild(element.children.namedItem('delete_list'));
            tableHead.removeChild(tableHead.children.namedItem('head_row'));
        });
    };

    function checkEventListener(element, list_iter, todo_iter, todo_row){
        element.addEventListener('click', (e)=>{
            collection.toggleDoneTodo(list_iter.name, todo_iter.title);
            todo_row.style.textDecoration = (todo_row.style.textDecoration === 'line-through') ? 'none' : 'line-through';
        }); 
    };

    function todoAddEventListener(element, list_iter, todo_iter, refresh_lists){
        element.addEventListener('click', (e)=>{
            e.stopPropagation();
            const td = e.target.closest('td');
            if(!td){
                return;
            }
                    
            if(td.className === 'title'){
                if(td.children.namedItem('title_div')){
                    return;
                }
                const div = document.createElement('div');
                div.id = 'title_div';

                const newLabel = document.createElement('label');
                newLabel.textContent = 'New Title:';
                newLabel.htmlFor = 'title_input';
                const newInput = document.createElement('input');
                newInput.placeholder = 'My new task';
                newInput.id = 'title_input';
                const newButton = document.createElement('button');
                newButton.textContent = 'Edit';
                newButton.addEventListener('click', (e)=>{
                    collection.editTodo(list_iter.name, todo_iter.title, 'title', newInput.value);
                    div.remove();
                    refresh_lists();
                });

                div.appendChild(newLabel);
                div.appendChild(newInput);
                div.appendChild(newButton);
                td.appendChild(div);
            }else if(td.className === 'description'){
                if(td.children.namedItem('description_div')){
                    return;
                }
                const div = document.createElement('div');
                div.id = 'description_div';

                const newLabel = document.createElement('label');
                newLabel.htmlFor = 'description_input';
                newLabel.textContent = 'New Description:';
                const newInput = document.createElement('input');
                newInput.placeholder = 'My new task is awesome!';
                newInput.id = 'description_input';
                const newButton = document.createElement('button');
                newButton.textContent = 'Edit';
                newButton.addEventListener('click', (e)=>{
                    collection.editTodo(list_iter.name, todo_iter.title, 'description', newInput.value);
                    div.remove();
                    refresh_lists();
                });

                div.appendChild(newLabel);
                div.appendChild(newInput);
                div.appendChild(newButton);
                td.appendChild(div);
            }else if(td.className === 'due_date'){
                if(td.children.namedItem('date_div')){
                    return;
                }
                const div = document.createElement('div');
                div.id = 'date_div';

                const newLabel = document.createElement('label');
                newLabel.htmlFor = 'date_input';
                newLabel.textContent = 'New Due Date:';
                const newInput = document.createElement('input');
                newInput.type = 'datetime-local';
                newInput.id = 'date_input';
                const newButton = document.createElement('button');
                newButton.textContent = 'Edit';
                newButton.addEventListener('click', (e)=>{
                    collection.editTodo(list_iter.name, todo_iter.title, 'dueDate', newInput.value);
                    div.remove();
                    refresh_lists();
                });

                div.appendChild(newLabel);
                div.appendChild(newInput);
                div.appendChild(newButton);
                td.appendChild(div);
            }else{
                return;
            }
        });

        element.addEventListener('dblclick', (e)=>{
            e.stopPropagation();
            const td = e.target.closest('td');
            if(!td){
                return;
            }else if(td.className === 'title' && td.children.namedItem('title_div')){
                td.removeChild(td.children.namedItem('title_div'));
            }else if(td.className === 'description' && td.children.namedItem('description_div')){
                td.removeChild(td.children.namedItem('description_div'));
            }else if(td.className === 'due_date' && td.children.namedItem('date_div')){
                td.removeChild(td.children.namedItem('date_div'));
            }
        });
    };

    function tbodyAddEventListener(element, refresh_lists){
        element.addEventListener('click', (e)=>{
            if(e.ctrlKey === true){
                e.stopPropagation();
                const task = e.target;
                const taskName = task.closest('.todo').children[1].textContent;
                if(task){
                    const listName = task.closest('.list_card').children.namedItem('name').dataset.name;
                    collection.deleteTodo(listName, taskName);
                    refresh_lists();
                }
            }
        });
    };

    return {
        addListEventListener, 
        nameEventListener,
        checkEventListener,
        todoAddEventListener,
        tbodyAddEventListener
    };
};