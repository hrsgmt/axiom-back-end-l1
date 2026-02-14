fetch("http://localhost:4000",{
  headers:{
    Authorization:"Bearer "+localStorage.getItem("token")
  }
}).then(r=>r.json()).then(console.log);
