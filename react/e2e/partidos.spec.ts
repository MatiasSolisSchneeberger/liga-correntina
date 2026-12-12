import { expect, test } from '@playwright/test'

test('HU-1: la portada muestra cada partido en una tarjeta y se nota quién ganó', async ({ page }) => {
  await page.goto('/')

  const partidos = page.getByRole('list', { name: 'Partidos' })
  const tarjeta = partidos.getByRole('article', { name: 'Camba Cuá FC contra River Plate' })

  await expect(partidos.getByRole('article')).toHaveCount(12)
  await expect(tarjeta.getByText('Ganó Camba Cuá FC')).toBeVisible()
})
