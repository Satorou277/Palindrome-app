function palindrome(mystring){
 var input = mystring.replace(/[^A~Z0-9]/ig, "").toLowerCase();
 var reversedInput = input.split('').reverse().join('');
 if (input === reversedInput){
    document.write("<div>" + mystring + " is a palindrome <div>")
 }
 else{
     document.write("<div>" + mystring + " is a palindrome <div>")
    }  
}
palindrome("civic")