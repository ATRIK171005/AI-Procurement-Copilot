import os

dir_path = r'C:\Users\Atrik Samanta\AI-Procurement-Copilot\frontend\src\app'

target = 'id="ai-fab"'

for root, _, files in os.walk(dir_path):
    for f in files:
        if f.endswith('page.tsx'):
            path = os.path.join(root, f)
            with open(path, 'r', encoding='utf-8') as file:
                lines = file.readlines()
            
            needs_update = False
            for i, line in enumerate(lines):
                if target in line and '<button' in line:
                    lines[i] = line.replace('<button', '<Link href="/ai-assistant"')
                    needs_update = True
                elif needs_update and '</button>' in line:
                    lines[i] = line.replace('</button>', '</Link>')
            
            if needs_update:
                with open(path, 'w', encoding='utf-8') as file:
                    file.writelines(lines)
                print(f'Updated FAB in {f}')
