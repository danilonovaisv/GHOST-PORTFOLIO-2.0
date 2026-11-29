#!/bin/bash
# Requer ffmpeg instalado
echo "1. Interpolando para 60fps..."
ffmpeg -y -i input_raw.mp4 -vf "minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:vsbmc=1:me_mode=bidir:search_param=32" -c:v libx264 -crf 16 -preset medium -an interp.mp4

echo "2. Forçando keyframes em todo frame (Passo Crítico para Scroll)..."
ffmpeg -y -i interp.mp4 -vf "scale=1920:-2:flags=lanczos" -c:v libx264 -x264-params keyint=1:min-keyint=1:scenecut=0 -g 1 -crf 18 -preset slow -pix_fmt yuv420p -movflags +faststart -an hero.mp4

echo "Concluído! Arquivo hero.mp4 pronto."
