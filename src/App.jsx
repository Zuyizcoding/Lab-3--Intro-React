import UserProfile from './UserProfile';
import Counter from './Counter';
import Login from './Login';
import Card from './Card';
import Accordion from './Accordion';
import TodoApp from './TodoApp';
import './App.css';

function App() {
  // User data for Exercise 4
  const user1 = {
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    avatarUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
    imageSize: 90,
  };

  const user2 = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatarUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
    imageSize: 90,
  };

  return (
    <div className="app">
      <h1>React Development Exercises</h1>
      
      {/* Exercise 3 & 4: UserProfile with Props */}
      <section>
        <h2>Exercise 3 & 4: User Profile Component</h2>
        <Card title="User Profile 1">
          <UserProfile userData={user1} theme="light" />
        </Card>
        <Card title="User Profile 2">
          <UserProfile userData={user2} theme="dark" />
        </Card>
      </section>

      {/* Exercise 5: Counter */}
      <section>
        <h2>Exercise 5: Counter Component</h2>
        <Card title="Counter">
          <Counter />
        </Card>
      </section>

      {/* Exercise 6: Login Form */}
      <section>
        <h2>Exercise 6: Login Form</h2>
        <Card title="Login">
          <Login />
        </Card>
      </section>

      {/* Exercise 7: Accordion */}
      <section>
        <h2>Exercise 7: Accordion Component</h2>
        <Card title="Accordion">
          <Accordion />
        </Card>
      </section>

      {/* Part VI: Todo App */}
      <section>
        <h2>Part VI: Todo List Application</h2>
        <TodoApp />
      </section>
    </div>
  );
}

export default App;
