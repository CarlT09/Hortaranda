window.onload= function(){

    var videoMap = {
        'video-container-inverno': "https://www.youtube.com/embed/gNAg9Tz78bw",
        'video-container-outono': "https://www.youtube.com/embed/EiotNS8fcqc",
        'video-container-primavera': "https://www.youtube.com/embed/sE4gZSFLa1M",
        'video-container-verao': "https://www.youtube.com/embed/3P0McJPP7-s"
    };


    for (var containerId in videoMap) {
        var container = document.getElementById(containerId);

        if (container) {
            var iframe = document.createElement('iframe');

            iframe.width = "640";
            iframe.height = "360";
            iframe.src = videoMap[containerId];
            iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";

            container.appendChild(iframe);
        }
    }
}