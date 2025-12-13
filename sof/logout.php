<?php
session_start();
session_destroy();
echo '<script>localStorage.clear(); window.location.href="login.html";</script>';
exit;
?>
