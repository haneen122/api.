(function getApi(){
     var xhttp = new XMLHttpRequest;
     xhttp.onreadystatechange = function(){
       if( this.readyState==4 && this.status==200){
        var result = this.responseText;
         var items = JSON.parse(result);
         
         
             var myText ="";

             for(var i=0;  i<items.length;i++){
             var cartoona =
              `
              <div class= "col-md-4 text-center mb-4 text-center">
              <img scr="${items[i].url}" class ='img-fluid>
              <h5> ${items[i].title} </h5>
              <h6> ${items[i].id}</h6>
              </div>
            
              `;
              myText =myText+cartoona;

        
        }
          document.querySelector(".test").innerHTML=myText;

       }

     }
     xhttp.open("GET","https://jsonplaceholder.typicode.com/photos",true);
     xhttp.send();

     

})();




//==========

/*fetch("https://dummyjson.com/products/search?q=phone")//asyncعدم التزامن 
.then(function(element){
  return element.json();//تحويل ل json

})
.then(function(items) {
  var data=items.products;
    var myText ="";

             for(var i=0;  i<data.length;i++){
             var cartoona =
              `
  
     <div class="col-md-4 col-sm-6 mb-3">
      <div class="card">
        <img src="${data[i].images[0]}" class="card-img-top img-fluid small-img">
        <div class="card-body">
         <h2>${data[i].title}</h2>
     <h5>${data[i].category}</h5>
     <h5>${data[i].price}$</h5>
        </div>
      </div>
    </div>
  
  
  `;
              myText =myText+cartoona;

        
        }
          document.querySelector(".test").innerHTML=myText;
 
  
})*/
 
//=========
/*( async function getApi(){
  var element= await fetch('https://dummyjson.com/products') //await عشان يستنو 
  var mohammed=await element.json();
var data = mohammed.products ;
    var myText ="";

        for(var i=0;  i<data.length;i++){
  var cartoona =
  `
  
     <div class="col-md-4 col-sm-6 mb-3">
      <div class="card">
        <img src="${data[i].images[0]}" class="card-img-top img-fluid small-img">
        <div class="card-body">
         <h2>${data[i].title}</h2>
     <h5>${data[i].category}</h5>
     <h5>${data[i].price}$</h5>
        </div>
      </div>
    </div>
  
  
  `;
    myText =myText+cartoona;
        }
  document.querySelector(".test").innerHTML=myText;

 })();*/