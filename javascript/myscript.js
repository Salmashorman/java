  var flag = false;
        function runApp() {

            flag = !flag;
            if (flag) {
                document.getElementById('myimg').src = "on.jpg"
            }
            else {
                document.getElementById('myimg').src = "off.jpg"
            }
        }
        function myf() {
            document.getElementById('i2').value =
                document.getElementById('i1').value
        }