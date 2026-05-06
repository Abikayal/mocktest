import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators ,ReactiveFormsModule,FormBuilder} from '@angular/forms';

@Component({
  selector: 'app-twowaydatabinding',
  templateUrl: './twowaydatabinding.component.html',
  styleUrls: ['./twowaydatabinding.component.css']
})
export class TwowaydatabindingComponent implements OnInit {
reform!: FormGroup;
  constructor(private fb: FormBuilder) {

  }


  inputvalue:string="";

  num:number=0;
  increment(){
    this.num++;
  }


  isvisible:boolean=false;
  show(){
    this.isvisible=!this.isvisible
  }
  
  srcad:string="https://png.pngtree.com/png-vector/20240819/ourmid/pngtree-cute-cartoon-baby-elephant-clipart-illustration-perfect-for-childrens-books-and-png-image_13545599.png"


image:string="assets/cartoon girl.jpg"

data:any=null
user:any;
  ngOnInit(): any {
    this.user={
      name:"Abinaya",
      id:102
    };
    this.reform = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    id: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });
    

    setTimeout(()=>{this.data="hello welcome"},2000)

    
  }

  inputdata:string=""

  price:number=0;
  quantity:number=0;
  total:number=0;

  update() {
  this.total=this.price * this.quantity
}

value:number=0;
add(){
  this.value++;
}
decrement(){
  this.value--;
}
reset(){
  this.value=0;
}

users:any=['abi','susi','gcbhsd'];

trackbymethod(users:any ,id:number){
  return id;
}

islogin:boolean=false;

Login(){
  this.islogin=!this.islogin;
}

username:any=[]

selectedoption:string='';


categories=[{
  name:'Fruits',
  items:['apple','banana','mango']
},
{
  name:'vegeis',
  items:['carrot','beetroot','cucumber']
}
]

items=["carrat","cucumber","mango","cake","icecream","table","chalk","broad","marker"]

arrayitems=[{item:"apple",selected:false},
             {item:"banana",selected:false},
             {item:"mango",selected:false},
             {item:"pineapple",selected:false},
             {item:"guava",selected:false}
  
]
selecteditem(arr:any){
  arr.selected=!arr.selected
}

userF={
  name:"",
  email:""
};
onsubmit(form:any){
  console.log(form.value);
  
}

logindata={
  name:"",
  email:"",
  id:""
};
onclick(form:any){
  console.log(form.value);
  
}





reclick(form:any){
  console.log(form.value);
  
}

click(){
  if(this.reform.invalid){
  console.log(this.reform.value);
  this.reform.reset()
}
else{
  return
}

  
}
}