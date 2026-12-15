
interface CohortMember{
    name:string,
    location:string,
    goals:string[],
   githubUrl?:string
   
    

}
const Myprofile:CohortMember={
name:"kassim",
location:"Garisa county",
goals:["to become professional developer"],
githubUrl:"https://github.com/sawainekassim"
}
function introduce(member:CohortMember):string{
    return `Hello ! ${member.name}.I am from ${member.location}.My goals are ${member.goals.join(", ")}.You can find me on github at ${member.githubUrl}`
}

console.log(introduce(Myprofile)


