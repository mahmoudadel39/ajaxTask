

function req (){
    var xhttp =new XMLHttpRequest()
    xhttp.onreadystatechange=function(){
        if(this.readyState==4 && this.status==200){
console.log(JSON.parse(this.responseText))
        }
    }
    xhttp.open( "Get","https://jsonplaceholder.typicode.com/posts",false)
    xhttp.send()
}
req()
 
var student1 ={
    name:"mahmoud",
    age :"23"
}
console.log(student1["name"])
var student2=new Object()
student2.name="tanya"
console.log(student2["name"])
var student3 =Object.create(student1,{
    id :{value: "200652"},
    hight :{value: "186 cm"}
})
console.log(student3.name)