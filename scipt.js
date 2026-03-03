const form =
                    document .getElementById("registration form");
                    const message =
                    document .getElementById("message");
                    form .addEventlistener("submit",function(event) {
                        event .preventdefault();
                        const fullname =
                        document .getElementById("fullname").value;
                        const email =
                        document .getElementById("email").value;
                        const password =
                        document .getElementById("password").value;
                        const confirmpassword =
                        Document .getElementById("confirmpassword").value;
                        //simple validation
                        if (password !== confirmpassword){
                            message.textcontent =
                            "passwords do not match!";
                            message.classname ="message error";
                            return
                        }
                        if (password.length < 6) {
                            message.textcontent ="password must be atleast  6 characters.";
                            message.classname ="message error";
                            return                        
                    }
                    //save your data to local storage(temporary storage in browser)
                    const user ={
                        fullname: fullname,
                        email: email,
                        password: password
                    };
                    localStorage.setItem("tecnoviceuser",JSON.stringify(user))
                    message.textContent ="registration succesfull";  
                    message.className ="message success";
                    form.reset();
                });