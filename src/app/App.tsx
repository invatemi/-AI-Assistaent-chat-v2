import { useEffect } from "react";
import { DefaultPage } from "@/pages";
import { useAppDispatch, RootState } from "./store";
import { useSelector } from "react-redux";
import { createChat } from "@/feature/chat/model";
import { ThemeProvider } from "@/feature/header/model/headerContext";
import "./style/index.css";

const App = () => {
  const dispatch = useAppDispatch();
  const { chatList } = useSelector((state: RootState) => state.chat);

  useEffect(() => {
    if (chatList.length === 0) {
      dispatch(createChat({ title: 'Новый чат' }));
    }
  }, [chatList.length, dispatch]);

  return (
    <ThemeProvider>
      <DefaultPage />
    </ThemeProvider>
  );
};

export default App;