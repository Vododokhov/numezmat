import History from '../models/History.js';

// Получение истории изменений пользователя
export const getUserHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const offset = (page - 1) * limit;

    const history = await History.getHistoryByUser(userId, limit, offset);

    res.status(200).json({
      history,
      pagination: {
        page,
        limit,
        offset,
        total: history.length // Для упрощения, в реальном приложении нужно делать отдельный запрос для получения общего количества
      }
    });
  } catch (error) {
    console.error('Get user history error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Получение истории изменений конкретного предмета
export const getItemHistory = async (req, res) => {
  try {
    const { itemId } = req.params;
    const userId = req.user.id;

    const history = await History.getHistoryByItem(itemId, userId);

    res.status(200).json({
      history
    });
  } catch (error) {
    console.error('Get item history error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};