@echo off
start "deployment-demo" /b cmd /c run-backend.cmd ^> d:\FSADSKILL\SKILL13-main\backend\backend-run.log 2^>^&1
