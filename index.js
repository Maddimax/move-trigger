const express = require('express');
const { exec } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/trigger-me-elmo', (req, res) => {
  const command = 'docker run --rm -it --volume /mnt/user/appdata/rclone:/config/rclone --volume /mnt/user/appdata/paperless/consume/fresh:/out rclone/rclone move -v gd:ScanSnap /out';
  
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error: ${error.message}`);
      res.status(500).send(`Error: ${error.message}`);
      return;
    }
    console.log(`Output: ${stdout}`);
    res.send('Docker command executed successfully');
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
