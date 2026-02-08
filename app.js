
        function add(a=0,b=0){
            return a+b;
        }

        function subtract(a=0,b=0){
           return a-b;
        }

        function multiply(a=0,b=0){
            return a* b;
        }
        function divide(a=0,b=1){
           if(b===0){
            return "Cannot divide by zero";
           }
           return a/b;
        }
        function showAdd(){
            let x=parseFloat(num1.value);
            let y=parseFloat(num2.value);
            output.innerText="Result = " + add(x,y);
        }

        function showSub(){
            let x=parseFloat(num1.value);
            let y=parseFloat(num2.value);
            output.innerText="Result = " + subtract(x,y);
        }
        function showMul(){
            let x=parseFloat(num1.value);
            let y=parseFloat(num2.value);
            output.innerText="Result = " + multiply(x,y);
        }
        function showDiv(){
            let x=parseFloat(num1.value);
            let y=parseFloat(num2.value);
            output.innerText="Result = " + divide(x,y);
        }