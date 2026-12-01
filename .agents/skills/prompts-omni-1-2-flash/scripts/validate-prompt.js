// Validação de estrutura de prompt para Gemini Omni 1.2 Flash
// Verifica se o prompt segue o padrão Progressive Disclosure

const fs = require('fs');
const path = require('path');

function validatePrompt(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const errors = [];
  let warnings = [];

  // Verifica tags obrigatórias
  const hasFirstFrame = content.includes('<FIRST_FRAME>');
  const hasLastFrame = content.includes('<LAST_FRAME>');

  if (!hasFirstFrame) {
    errors.push('Tag <FIRST_FRAME> não encontrada no prompt');
  }

  if (!hasLastFrame) {
    errors.push('Tag <LAST_FRAME> não encontrada no prompt');
  }

  // Verifica estrutura Progressive Disclosure (contexto → personagem → cenário → ação → final)
  const sections = ['Contexto', 'Personagem', 'Cenário', 'Ação', 'Finalização'];
  let foundSections = 0;

  for (const section of sections) {
    if (new RegExp(section, 'i').test(content)) {
      foundSections++;
    }
  }

  if (foundSections < 3) {
    warnings.push(`Apenas ${foundSections}/5 seções Progressive Disclosure encontradas`);
  }

  // Verifica tags de estilo
  const hasStyleTag = content.includes('<STYLE>');
  if (!hasStyleTag) {
    warnings.push('Tag <STYLE> não encontrada - recomendado especificar estilo visual');
  }

  // Verifica tags de áudio
  const hasAudioRef = content.includes('<AUDIO_REF>');
  if (!hasAudioRef) {
    warnings.push('Tag <AUDIO_REF> não encontrada - áudio pode não ser sincronizado');
  }

  // Verifica consistency de personagem (se houver referência)
  const characterMentions = (content.match(/personagem/gi) || []).length;
  if (characterMentions > 0 && !content.includes('<IMAGE_REF')) {
    warnings.push('Personagem mencionado mas <IMAGE_REF> não usado - consistência pode ser comprometida');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    score: (100 - errors.length * 15 - warnings.length * 5)
  };
}

// CLI usage
const filePath = process.argv[2];
if (!filePath) {
  console.error('Uso: node validate-prompt.js <caminho-do-arquivo-prompt.md>');
  process.exit(1);
}

const result = validatePrompt(filePath);

console.log('=== Validação de Prompt Gemini Omni ===');
console.log(`Arquivo: ${filePath}`);
console.log(`\\nResultado: ${result.valid ? '✓ VÁLIDO' : '✗ INVÁLIDO'}`);
console.log(`\\nPontuação: ${result.score}/100`);

if (result.errors.length > 0) {
  console.log('\\nErros:');
  result.errors.forEach(e => console.log(`  ❌ ${e}`));
}

if (result.warnings.length > 0) {
  console.log('\\nAvisos:');
  result.warnings.forEach(w => console.log(`  ⚠ ${w}`));
}

if (result.errors.length === 0 && result.warnings.length === 0) {
  console.log('\\n✓ Prompt estruturado corretamente');
} else if (result.valid) {
  console.log('\\n⚠ Prompt válido mas com avisos de otimização');
} else {
  console.log('\\n✗ Prompt precisa de correções antes do uso');
  process.exit(1);
}