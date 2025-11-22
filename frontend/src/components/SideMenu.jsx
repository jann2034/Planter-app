import { NavLink } from 'react-router-dom';

export default function SideMenu(){
    return(
            <aside className="sidebar">
                <NavLink to='/' end>
                    {({ isActive }) => (
                        <img
                            className="icon"
                            alt='home'
                            src={isActive ? '/homeActive.png' : '/homeDefault.png'}
                        />
                    )}
                </NavLink>

                <NavLink to='/settings'>
                    {({ isActive }) => (
                        <img
                            className="icon"
                            alt='settings'
                            src={isActive ? '/settingsActive.png' : '/settingsDefault.png'}
                        />
                    )}
                </NavLink>

                <NavLink to='/chat'>
                    {({ isActive }) => (
                        <img
                            className="icon"
                            alt='chat'
                            src={isActive ? '/chatActive.png' : '/chatDefault.png'}
                        />
                    )}
                </NavLink>
            </aside>
    )
}