import { useLoaderData } from 'react-router-dom';
import ReactTabs from './../components/ReactTabs';
import Banner from '../components/Banner';

const Home = () => {
    const jobs = useLoaderData();
    console.log(jobs)
    return (
        <div>
            <Banner></Banner>
            <ReactTabs jobs={jobs} />
        </div>
    );
};

export default Home;