<?php
session_start();

// ==========================================
// Admin Login Configuration
// ==========================================
// The password required to access the admin panel
$admin_password = 'foodplazasecret';

// Database settings
$host     = 'localhost';
$dbname   = 'food_plaza';
$username = 'root';
$password = ''; 

// ==========================================
// Authentication Logic
// ==========================================
if (isset($_POST['login_password'])) {
    if ($_POST['login_password'] === $admin_password) {
        $_SESSION['logged_in'] = true;
    } else {
        $error = "Incorrect password. Access denied.";
    }
}

if (isset($_GET['logout'])) {
    session_destroy();
    header("Location: admin.php");
    exit;
}

// ==========================================
// Render Login Form if NOT authenticated
// ==========================================
if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Food Plaza - Secure Access</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body { font-family: 'Poppins', sans-serif; background: #0A0A0A; color: #fff; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
        .login-container { background: #121212; padding: 3.5rem 3rem; border-radius: 8px; border: 1px solid #D4AF37; text-align: center; box-shadow: 0 15px 35px rgba(0,0,0,0.8); width: 100%; max-width: 400px; }
        h2 { font-family: 'Playfair Display', serif; color: #D4AF37; margin-bottom: 2rem; font-size: 2rem; letter-spacing: 1px; }
        .input-group { position: relative; margin-bottom: 1.5rem; }
        .input-group i { position: absolute; left: 15px; top: 12px; color: #D4AF37; }
        input[type="password"] { width: 100%; padding: 12px 15px 12px 45px; border: 1px solid #333; background: #1a1a1a; color: white; border-radius: 4px; box-sizing: border-box; font-size: 1rem; transition: 0.3s; }
        input[type="password"]:focus { outline: none; border-color: #D4AF37; }
        button { background: linear-gradient(45deg, #B5952F, #F9E596); color: #000; width: 100%; padding: 12px 20px; border: none; border-radius: 4px; font-weight: 600; font-size: 1rem; cursor: pointer; transition: 0.3s; box-shadow: 0 5px 15px rgba(212,175,55,0.2); }
        button:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(212,175,55,0.4); }
        .error { background: rgba(255, 77, 77, 0.1); color: #ff4d4d; padding: 10px; border-radius: 4px; margin-bottom: 1.5rem; font-size: 0.9rem; border: 1px solid rgba(255, 77, 77, 0.3); }
        .hint { font-size: 0.8rem; color: #666; margin-top: 2rem; border-top: 1px solid #333; padding-top: 1rem; }
    </style>
</head>
<body>
    <div class="login-container">
        <h2><i class="fas fa-lock" style="font-size: 1.5rem; display: block; margin-bottom: 10px;"></i>Admin Portal</h2>
        <?php if(isset($error)) echo "<div class='error'>$error</div>"; ?>
        <form method="POST" action="">
            <div class="input-group">
                <i class="fas fa-key"></i>
                <input type="password" name="login_password" placeholder="Enter Owner Password" required>
            </div>
            <button type="submit">Secure Login</button>
        </form>
        <p class="hint">Default Password: <strong>foodplazasecret</strong></p>
    </div>
</body>
</html>
<?php
    exit;
}

// ==========================================
// Dashboard Logic (If Authenticated)
// ==========================================
try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Fetch all requests ordered by newest first
    $stmt = $pdo->query("SELECT * FROM contacts ORDER BY created_at DESC");
    $contacts = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
} catch(PDOException $e) {
    if (strpos($e->getMessage(), 'Unknown database') !== false) {
        $db_error = "<strong>Database 'food_plaza' not found!</strong><br>Please import the database.sql file using phpMyAdmin to create the database and tables.";
    } else {
        $db_error = "<strong>Database Error:</strong><br>" . htmlspecialchars($e->getMessage());
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Food Plaza - Owner Dashboard</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body { font-family: 'Poppins', sans-serif; background: #f4f4f4; color: #333; margin: 0; padding: 0; }
        .topbar { background: #0A0A0A; padding: 1rem 5%; display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #D4AF37; }
        .topbar h1 { font-family: 'Playfair Display', serif; color: #D4AF37; margin: 0; font-size: 1.5rem; letter-spacing: 1px; }
        .topbar h1 span { color: #fff; }
        .logout-btn { background: #222; color: #D4AF37; border: 1px solid #D4AF37; padding: 8px 20px; text-decoration: none; border-radius: 4px; font-weight: 500; font-size: 0.9rem; transition: 0.3s; }
        .logout-btn:hover { background: #D4AF37; color: #0A0A0A; }
        
        .container { max-width: 1200px; margin: 2rem auto; padding: 0 5%; }
        
        .card { background: #fff; border-radius: 8px; box-shadow: 0 5px 20px rgba(0,0,0,0.05); padding: 2rem; overflow-x: auto; }
        .card-header { margin-bottom: 1.5rem; color: #111; font-weight: 600; font-size: 1.2rem; }
        
        table { width: 100%; border-collapse: collapse; min-width: 800px; }
        th, td { padding: 15px; text-align: left; border-bottom: 1px solid #eee; font-size: 0.95rem; }
        th { background: #fdfdfd; color: #888; font-weight: 500; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 1px; }
        tr:last-child td { border-bottom: none; }
        tr:hover td { background-color: #fafafa; }
        
        .id-badge { background: #f0f0f0; padding: 3px 8px; border-radius: 4px; color: #555; font-size: 0.8rem; font-weight: 600; }
        .date { color: #888; font-size: 0.85rem; }
        .name { font-weight: 600; color: #111; }
        .email { color: #D4AF37; text-decoration: none; }
        .email:hover { text-decoration: underline; }
        
        /* The message cell handles Party Size and Request Details */
        .msg-cell { line-height: 1.5; color: #555; white-space: pre-wrap; max-width: 400px; }
        
        .empty { text-align: center; padding: 3rem 0; color: #888; }
        .empty i { font-size: 3rem; color: #ddd; margin-bottom: 1rem; }
        
        .alert { background: #fff3cd; color: #856404; padding: 15px 20px; border-radius: 4px; border-left: 4px solid #ffeeba; margin-bottom: 2rem; }
    </style>
</head>
<body>

    <div class="topbar">
        <h1>Food<span>Plaza</span> Owner Portal</h1>
        <a href="?logout=1" class="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
    </div>

    <div class="container">
        
        <?php if (isset($db_error)): ?>
            <div class="alert">
                <?= $db_error ?>
            </div>
        <?php else: ?>
        
            <div class="card">
                <div class="card-header"><i class="fas fa-inbox" style="color: #D4AF37;"></i> Recent Requests & Reservations (<?= count($contacts) ?>)</div>
                
                <?php if (count($contacts) > 0): ?>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Received On</th>
                                <th>Customer Name</th>
                                <th>Contact Email</th>
                                <th>Reservation / Message Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($contacts as $row): ?>
                                <tr>
                                    <td><span class="id-badge">#<?= htmlspecialchars($row['id']) ?></span></td>
                                    <td>
                                        <div class="date"><?= date('M j, Y', strtotime($row['created_at'])) ?></div>
                                        <div class="date" style="font-size: 0.75rem;"><?= date('g:i A', strtotime($row['created_at'])) ?></div>
                                    </td>
                                    <td class="name"><?= htmlspecialchars($row['name']) ?></td>
                                    <td><a href="mailto:<?= htmlspecialchars($row['email']) ?>" class="email"><?= htmlspecialchars($row['email']) ?></a></td>
                                    <td class="msg-cell"><?= nl2br(htmlspecialchars($row['message'])) ?></td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                <?php else: ?>
                    <div class="empty">
                        <i class="far fa-folder-open"></i>
                        <h3>Your inbox is clean!</h3>
                        <p>No reservations or contact requests have been made yet.</p>
                    </div>
                <?php endif; ?>
            </div>
            
        <?php endif; ?>
        
    </div>

</body>
</html>
