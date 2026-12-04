import { Client, Users, ID } from 'node-appwrite';

export default async ({ req, res, error }) => {
  try {
    const rawBody = req.body;
    const payload = typeof rawBody === 'string' && rawBody.length > 0
      ? JSON.parse(rawBody)
      : (rawBody || {});

    const { name, email, password, role } = payload;

    if (!name || !email || !password || !role) {
      return res.json(
        { success: false, message: 'Weka jina, email, password, na role.' },
        400
      );
    }

    const client = new Client()
      .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
      .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
      .setKey(process.env.APPWRITE_API_KEY);

    const users = new Users(client);

    const newUser = await users.create(
      ID.unique(),
      email,
      undefined,
      password,
      name
    );

    const cleanRole = String(role).toLowerCase();
    const labels = cleanRole === 'admin' ? ['admin'] : ['staff', cleanRole];
    await users.updateLabels(newUser.$id, labels);

    return res.json({
      success: true,
      user: {
        id: newUser.$id,
        name: newUser.name,
        email: newUser.email,
        labels
      }
    });
  } catch (err) {
    error(err.message);
    return res.json({ success: false, message: err.message }, 500);
  }
};
