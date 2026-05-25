import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('agromobile.db');

export const initDatabase = () => {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS colheitas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        data_colheita TEXT NOT NULL,
        tipo_fruta TEXT NOT NULL,
        quantidade_kg REAL NOT NULL,
        trabalhador_responsavel TEXT
      );
    `);
    console.log('Tabela de colheitas pronta para uso!');
  } catch (error) {
    console.error('Erro ao criar as tabelas:', error);
  }
};

export const insertColheita = async (data_colheita, tipo_fruta, quantidade_kg, trabalhador_responsavel) => {
  try {
    const result = await db.runAsync(
      'INSERT INTO colheitas (data_colheita, tipo_fruta, quantidade_kg, trabalhador_responsavel) VALUES (?, ?, ?, ?)',
      [data_colheita, tipo_fruta, quantidade_kg, trabalhador_responsavel]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Erro ao inserir registro:', error);
    throw error;
  }
};

export const getTodasColheitas = async () => {
  try {
    const todas = await db.getAllAsync('SELECT * FROM colheitas ORDER BY id DESC');
    return todas;
  } catch (error) {
    console.error('Erro ao buscar registros:', error);
    return [];
  }
};

export const updateColheita = async (id, data_colheita, tipo_fruta, quantidade_kg, trabalhador_responsavel) => {
  try {
    await db.runAsync(
      'UPDATE colheitas SET data_colheita = ?, tipo_fruta = ?, quantidade_kg = ?, trabalhador_responsavel = ? WHERE id = ?',
      [data_colheita, tipo_fruta, quantidade_kg, trabalhador_responsavel, id]
    );
    console.log(`Colheita ${id} atualizada com sucesso!`);
  } catch (error) {
    console.error('Erro ao atualizar colheita:', error);
    throw error;
  }
};

export const deleteColheita = async (id) => {
  try {
    await db.runAsync('DELETE FROM colheitas WHERE id = ?', [id]);
    console.log(`Colheita ${id} deletada com sucesso!`);
  } catch (error) {
    console.error('Erro ao deletar colheita:', error);
    throw error;
  }
};