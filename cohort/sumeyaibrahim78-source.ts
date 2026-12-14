interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const myProfile: CohortMember = {
  name: "sumeya ibrahim",
  location: "Garissa, Kenya",
  goals: [
    "Become a software engineer",
    "Build useful applications",
    "Improve my coding skills"
  ],
  githubUrl: "https://github.com/sumeyaibrahim-design"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(myProfile));
