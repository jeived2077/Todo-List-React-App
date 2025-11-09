import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import './App.css';
import {Button, Checkbox} from "@mui/material";
import {useState} from "react";





function AddTask(name_task, date_complete) {

    const newTask = {
        name_task: name_task,
        date_create: Date.now(),
        date_complete: date_complete,
        complete: false
    };


    const old_task = localStorage.getItem('tasks');

    let tasks = [];


    if (old_task) {

            tasks = JSON.parse(old_task);

    }



    tasks.push(newTask);


    localStorage.setItem('tasks', JSON.stringify(tasks));
}




function TaskInput(){
    return (
        <form>
            <label>
                Введите задачу:
                <input type="text" name="name_task" id="name_task" />
            </label>
            <label>
                Введите дату окончания задачи:
                <input type="date" name="date_complete" id="date_complete" />
            </label>
            <Button onClick={() => AddTask(
                document.getElementById('name_task').value,
                document.getElementById('date_complete').value
            )}>Создать задачу</Button>
        </form>
    )




}
function App() {
    const [filterStatus, setFilterStatus] = useState('no_complete');
    const [showTaskInput, setShowTaskInput] = useState(false);
    const handleAddTaskClick = () => {
        setShowTaskInput(true);
    };
    const handleFilterChange = (event) => {

        setFilterStatus(event.target.value);
    };
    let task_list = null
    if (localStorage.getItem('tasks') == null){
         task_list = null
    }
    else {
        task_list = JSON.parse(localStorage.getItem('tasks'))
    }

    switch (filterStatus) {
        case 'no_complete':
            return task_list.complete === false;
            case 'complete':
                return task_list.complete === true;
                case 'disabled':
                    return task_list.date_complete >= Date.now()
        case 'all':
        default:

            return true;


    }







  return (

      <div className="App">
          <div>
              <text>Пожалуйста выберите из фильтра какие задачи вам вывести</text>
              <select defaultValue={"no_complete"} value={filterStatus} onChange={handleFilterChange}>
                  <option value="complete" >Выполнены</option>
                  <option value="no_complete">Не выполненные</option>
                  <option value="disabled">Просрочены</option>
                  <option value="all">Все</option>
              </select>

          </div>

          {showTaskInput && <TaskInput />}


          {!showTaskInput && <Button onClick={handleAddTaskClick}>Добавить задачу</Button>}


          <div className="List_task">


              <text>Список задач</text>
              <List sx={{ width: '100%', maxWidth: 360 }}>
                  <ListItem>

                      <ListItemText primary ={task_list.name_task} secondary={task_list.date_create} thre />
                  </ListItem>

              </List>
          </div>
      </div>

  );
}

export default App;
