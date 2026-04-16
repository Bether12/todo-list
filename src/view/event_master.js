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

    function nameEventListener(){

    };

    return {addListEventListener};
};