import {  createBrowserRouter,  Outlet,  RouterProvider } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { TaskList } from "./components/TaskList";
import { TrashedTaskList } from "./components/TrashedTaskList";

const router = createBrowserRouter([
  {
    element: (
      // AppLayoutでOutletをラップ
      <AppLayout>
        <Outlet />
      </AppLayout>
    ),
    children: [
      {
        //タスク一覧画面
        path: "/",
        element: <TaskList />, //タスク一覧を表示
      },
      {
        //ゴミ箱画面
        path: "/trash",
        element: <TrashedTaskList />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
