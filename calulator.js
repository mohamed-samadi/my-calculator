const container = document.getElementsByClassName("container")[0];
const result = document.getElementById('result' ) ;
const calcul = document.getElementById('calcul' ) ;
const obj = {
  C: "C",
  DEL: "DEL",
  Mod: "%",
  devide: "/",
  n7: "7",
  n8: "8",
  n9: "9",
  multiply: "*",
  n4: "4",
  n5: "5",
  n6: "6",
  substruct: "-",
  n1: "1",
  n2: "2",
  n3: "3",
  addition: "+",
  n0: "0",
  point: ".",
  equal: "="
};

Object.entries(obj).forEach(([key, value]) => {
  const myinput = document.createElement("input");
  myinput.type = "button";
  myinput.value = value;
  myinput.id = key;

  container.appendChild(myinput);

        myinput.addEventListener("click" , ()=>{
                if (key === "C"){
   
            calcul.value = '0' ;
            result.value = "=" ;
   
    }else if (key === "DEL"){
      
              const lastIndex = calcul.value.length - 1;
              if (calcul.value.length === 1){
                calcul.value = "0" ;
                result.value = "=" ;
              }else {
                calcul.value = calcul.value.slice(0 , lastIndex ) ;
                result.value = "=" ;
              }        
  
    }
    else  if (key === "Mod" || key === "substruct"  || key === "devide"  || key === "addition" || key === "multiply"){
           
                const lastIndex = calcul.value.length - 1;
                
                const lastElement = calcul.value[lastIndex] ; // get the last elemet of calcul
                const regex = /(%|\/|\*|\+|-|\.)$/;
                // check if the last element has an oprerator
                if (!regex.test(lastElement) ){ 
                    // add operator if the last emeent not an operator
                    calcul.value = calcul.value + value;
                }else {
                    // repalce the last element of string
                    calcul.value = calcul.value.replace(regex, value) ;
                }
  }
    
    else if ( !isNaN(Number(value))){
                calcul.value === "0" ? calcul.value =  value : calcul.value =  calcul.value + value ;
    }else if (key === "point"){
            const regex = /([^0-9]+$)|([0-9]+\.[0-9]*$)/ ;
            regex.test(calcul.value) ? calcul.value = calcul.value : calcul.value = calcul.value + ".";
    }

    
    else if (key === "equal"){
    
            let list_cal = calcul.value.split(/(\+|\-|\*|\/|%)/);


                 function resultFinal(list_c){
                        const lengthList = list_c.length ;


                        try {
                                                    let i = 0 ;

                        while(i < lengthList){
                                let operators = ["%" , "/" , "*" , "+" , "-"] ;

                                if (operators.includes(list_c[i])){
                                    let x = Number(list_c[i-1]) ;
                                    let y = Number(list_c[i+1]) ;
                                    let res = null ;
                                    if (list_c[i] === "%"){
                                
                                        if (y === 0){
                                                throw new Error("0") ;
                                                }else {
                                                      res = x % y ; 
                                                } ;

                                    }else if (list_c[i] === "/"){
                                            if (y === 0){
                                                // handle the division by zero error
                                                throw new Error("can't divide by zero") ;
                                                }else {
                                                    res = x / y;
                                                } ;
                                    }else if (list_c[i] === "*"){
                                        res = x * y;
                                    }else if (list_c[i] === "+"){
                                        res = x + y;
                                    }else if (list_c[i] === "-"){
                                        res = x - y ; 
                                    }
                                    // replace the three first element to res
                                    list_c.splice(i - 1, 3, res);
                                        i = 0;
                                }else{
                                    i++ ;
                                }
                            }
                            return list_c[0];
                        }catch (error) {
                            return error.message ;
                        }

                    } 
result.value = "="+ resultFinal(list_cal) ;
            
    } ;
        })    });

