import Counter from "./components/Counter";
import MyCheckBox from "./components/MyCheckBox";
import MyInput from "./components/MyInput";
import Form from "./components/Form";
import Form2 from "./components/Form2";
import Form3 from "./components/Form3";

interface MybuttonProps {
  title: string;
  disabled: boolean;
}
const MyButton = ({ title, disabled }: MybuttonProps) => {
  return <button disabled={disabled}>{title}</button>;
};



function App() {
  return (
    <div>
      <h1>Welcome to my app</h1>
      <Form3 />
      <Form2 />
      <br />
      <MyButton title="Disabled button" disabled={true} />
      <Counter />
      <MyInput />
      <MyCheckBox />
      <Form />
    </div>
  );
}

export default App;
