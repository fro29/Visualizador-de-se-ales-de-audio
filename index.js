document.getElementById("audio")
    .addEventListener("change", (event)=>{
        const file = event.target.files[0];

        const reader = new FileReader();
        reader.addEventListener("load",(event)=>{
            const arrayBuffer = event.target.result;

            const audioContext = new (window.AudioContext || window.webkitAudioContext)(); 
            audioContext.decodeAudioData(arrayBuffer, (audioBuffer)=>{
                visualize(audioBuffer);
            });
        })
        reader.readAsArrayBuffer(file);

    });
    function visualize(audioBuffer){
        const canvas = document.getElementById("canvas");
        canvas.width = 800;
        canvas.height = 200;

        
        const canvasContext = canvas.getContext("2d");

        const channelData = audioBuffer.getChannelData(0);

        const numberOfChunks = 400;
        const chunkSize = Math.ceil(channelData.length/numberOfChunks);

        canvasContext.fillStyle = "#5271FF";
        
        const center = canvas.height/2;
        const barWidth = canvas.width / numberOfChunks;

        //canvasContext.fillRect(0, 0, canvas.width,canvas.height);
        
        //console.log(canvas.width,canvas.height);




        for(let i = 0; i < numberOfChunks; i++){
            const chunk = channelData.slice(i*chunkSize,(i+1)*chunkSize);
            const min = Math.min(...chunk) *20;
            const max = Math.max(...chunk) *20;

            canvasContext.fillRect(i*barWidth,center - max, barWidth, max + Math.abs(min));

            
            console.log(min, max);

        }
    }