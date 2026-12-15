
interface CohortMember{
    name:string,
    location:string,
    goals:string[],
   githubUrl?:string
   
    

}
const Mypofile:CohortMember={
name:"kassim",
location:"Garisa county",
goals:["to become professional web developer","AI Engineer"],
githubUrl:"https://github.com/kassimsawaine"
}
function introduce(member:CohortMember):string{
    return `Hello! my name is ${member.name}.I am from ${member.location}.My goals are ${member.goals.join(", ")}.You can find me on github at ${member.githubUrl}`
}

console.log(introduce(Mypofile))


