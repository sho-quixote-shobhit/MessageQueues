const { Worker } = require('bullmq');

const sendMail = () =>
  new Promise((res) => setTimeout(() => res(), 5 * 1000));

const notificationWorker = new Worker(
  'email-queue',
  async (job) => {
    console.log(`Message Received, ${job.id}`);
    console.log(`Message Data:`, job.data);
    await sendMail();
  },
  {
    connection: {
      host: '127.0.0.1',
      port: 6379,
    },
  }
);
