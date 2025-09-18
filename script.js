let input=document.getElementById("input")
        let button=document.querySelectorAll(".btn")
        
        let numb=document.querySelectorAll(".num")



         numb.forEach(num=>{
            num.addEventListener("click",()=>{
                input.value+=num.textContent
            })
        })

         document.querySelectorAll(".sym").forEach(sym=>{
            sym.addEventListener("click",()=>{
                input.value+=sym.textContent
            })
        })
       
        document.querySelector(".clear").addEventListener("click",()=>{
            input.value=""
        })
        
        document.querySelector(".delete").addEventListener("click",()=>{
            input.value=input.value.toString().slice(0,-1)
        })

       

        document.querySelector(".eq").addEventListener("click",()=>{
            try{
               input.value=eval(input.value)
            }
            catch(error){
                input.value="Error";
                
            }
            
        })
        input.value=""
        input.addEventListener("keydown",(e)=>{
            if(!/[0-9+\-*%/.()]/.test(e.key)&&e.key!=="Backspace"&&e.key!=="Enter"){
                e.preventDefault()
            }
        })