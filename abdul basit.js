$(document).ready(function(){
    $("#btn").click(function(){
        let name =$("#input-name").val()
        $("#output-name").text(name)
        let image= $("#input-image").val()
        $("#output-image").attr("src",image)

        let handle = $("#input-handle").val()
        $("a").attr("href",handle)
    })
})