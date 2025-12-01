function strings()
{
    var string1 = document.getElementById("First Name").value;
    var string2 = document.getElementById("Last Name").value;
    var string3 = document.getElementById("Zip Code").value;
    var allCorrect = false;
    var both = string1 + string2;
    var backwards = string1 + string2;

    document.getElementById("nameResults1").innerHTML =  " " + string1;
    document.getElementById("nameResults2").innerHTML = " " + string2;
    document.getElementById("zipResults").innerHTML = " " + string3;

    var len = string1.length;
    //alert("length of first name = " + len);
    if (string1.length  > 1)
    {
        document.getElementById("nameResults1").innerHTML = "Correct number of digits for  first name!";
    }
    else if (len > 20)
    {
        document.getElementById("nameResults1").innerHTML = "Name must not exceed 20 digits.";
    }
    else if (len == 0)
    {
        document.getElementById("nameResults1").innerHTML = "Name cannot be blank.";
    }
   

    var len = string2.length;
    //alert("length of last name = " + len);
    if (string2.length  > 1)
    {
        document.getElementById("nameResults2").innerHTML = "Correct number of digits for  last name!";
    }
    else if (len > 20)
    {
        document.getElementById("nameResults2").innerHTML = "Name must not exceed 20 digits.";
    }
    else if (len == 0)
    {
        document.getElementById("nameResults2").innerHTML = "Name cannot be blank.";
    }
    
    
    var len = string3.length;
    //alert("length of zip code = " + len);
    if (string3.length  == 5)
    {
        document.getElementById("zipResults").innerHTML = "Correct number of digits for zip code!";
    }  
    else if (len > 5)
    {
        document.getElementById("zipResults").innerHTML = "Zip code must be exactly 5 digits.";
    }
    else if (len < 5)
    {
        document.getElementById("zipResults").innerHTML = "Zip code must be exactly 5 digits.";
    }
   
}

function strings2()
{
    document.getElementById("stringForm").style.display = "none";   
    
}