import Link from "next/link";
import { JobType } from "../../constant/jobs";
import JobCard from "./JobCard";


const JobLists = ({ title, jobs, showAll }: JobListsProps) => {
  return (
    <section>
      <div className="container mx-auto p-4 mt-4">
        {title && (
          <h2 className="text-center text-3xl mb-4 font-bold border border-gray-300 p-3">
            {title}
          </h2>
        )}

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job}/>
          ))}
        </section>
      </div>
      {showAll && (
        <Link href="/jobs" className="block text-xl text-center">
          <i className="fa fa-arrow-alt-circle-right"></i>
          Show All Jobs
        </Link>
      )}
    </section>
  );
};

export default JobLists;

interface JobListsProps {
  title: string;
  jobs: JobType[];
  showAll: boolean;
}
