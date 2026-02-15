const {Queue} = require('bullmq')

const notificationQueue = new Queue('email-queue');

async function init(){
    const res = notificationQueue.add("email-to-shobhit", {
        email : "vipershob01@gmail.com",
        subject : "Welcome",
        body : "Hey!!"
    })
    console.log("job added to queue", (await res).id);
}

init();