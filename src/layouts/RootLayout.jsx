import { Outlet } from 'react-router-dom';
import Header from '../components/Header';


const RootLayout = () => {
    return (
    <>
        <Header />
        <main>
            <Outlet />
        </main>
        <Footer /> 
    </>
    );
}

export default RootLayout;    
    