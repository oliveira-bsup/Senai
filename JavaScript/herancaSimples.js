class Animal{
    falar(){
        console.log("o animal faz um som")
    }
}
class cachorro extends Animal{
    falar(){
        console.log("AuAu")
    }
}
new cachorro().falar();
new Animal().falar();


