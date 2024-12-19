import { NavLink, useLocation } from "react-router-dom";
import "./style.scss";
import { Icon } from "@/shared/ui/icon";
import { menuData } from "./consts";

export const NavBar = () => {
    const location = useLocation();
    const path = location.pathname;
    
    if(path == "/") {
        return null;
    }

    return (
        <div className="navbar">
            <div className="navbar__list">
                {menuData.map((item, index) => (
                    <NavLink 
                        to={item.link} 
                        key={index}
                    >
                        {({ isActive }: { isActive: boolean }) => (
                            <>
                                {item.icon === "tasks" || item.icon === "wallet" ?
                                    <Icon 
                                        size={30}
                                        stroke={`${isActive ? "white" : "#8E8E93"}`} 
                                        src={`/menu/${item.icon}.svg`} 
                                    />
                                    :
                                    <Icon 
                                        size={30}
                                        fill={`${isActive ? "white" : "#8E8E93"}`} 
                                        src={`/menu/${item.icon}.svg`} 
                                    />
                                }
                                <span className={`${isActive && "active"}`}>{item.name}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </div>
        </div>
    );
};