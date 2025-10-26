import Showcase from './Showcase'
import TopBanner from './TopBanner'
import JobLists from '../features/jobs/JobList'
import { jobListings } from '../constant/jobs'
import BottomBanner from './BottomBanner'

const Home = () => {
  return (
    <div>
        <Showcase/>
        <TopBanner/>
        <JobLists title=" Recent Jobs" jobs={jobListings} showAll={true}/>
        <BottomBanner/>
    </div>
  )
}
export default Home