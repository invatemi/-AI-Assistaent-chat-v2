import { useEffect } from "react";
import { DefaultPage } from "@/pages"
import { useAppDispatch, RootState } from "./store";
import { useSelector } from "react-redux";
import { createChat } from "@/feature/ChatInput/model";
import "./style/index.css"

const App = () => {
  const dispatch = useAppDispatch();
  const { chatList } = useSelector((store : RootState) => store.chat)

  useEffect(() => {
    if(chatList.length === 0) {
      dispatch(createChat({ title: 'Новый чат' }));
    }
  })

  return <DefaultPage/>
}

export default App
