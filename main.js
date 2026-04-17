function openGarageGate(){

    let car_Counter = 12;
    const max_Cars = 25;

    while (car_Counter <= max_Cars){
        window.alert("Car " + car_Counter + " has entered");
        car_Counter += 1;
    }
        
    window.alert("Too many cars :(");

}