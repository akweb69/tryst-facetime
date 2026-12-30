import { Outlet } from "react-router-dom";

const HomeLayout = () => {
    return (
        <div>
            <div className="">
                <Outlet />
            </div>
        </div>
    );
};

export default HomeLayout;