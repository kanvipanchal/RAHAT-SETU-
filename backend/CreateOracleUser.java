import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class CreateOracleUser {
    public static void main(String[] args) {
        String url = "jdbc:oracle:thin:@//localhost:1521/FREEPDB1";
        String user = "sysdba";
        String password = "Welcome123";

        try (Connection conn = DriverManager.getConnection(url, user, password);
             Statement stmt = conn.createStatement()) {

            // Create user
            stmt.execute("CREATE USER rahat_setu IDENTIFIED BY Welcome123");

            // Grant privileges
            stmt.execute("GRANT CONNECT, RESOURCE, DBA TO rahat_setu");

            // Alter user settings
            stmt.execute("ALTER USER rahat_setu DEFAULT TABLESPACE USERS");
            stmt.execute("ALTER USER rahat_setu GRANTED ROLE CONNECT");
            stmt.execute("ALTER USER rahat_setu GRANTED ROLE RESOURCE");

            System.out.println("Oracle user 'rahat_setu' created successfully");

        } catch (Exception e) {
            System.err.println("Error creating Oracle user: " + e.getMessage());
            e.printStackTrace();
        }
    }
}