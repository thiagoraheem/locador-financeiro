using Microsoft.EntityFrameworkCore;

namespace Locador.Service.Context;

public partial class LocadorContext : DbContext
{
	private readonly string ConnectionString = "Data Source=srvsqlblomaq01\\prd;Initial Catalog=Locador;Uid=locador;pwd=blomaq@20;Encrypt=False";

	public LocadorContext(string connectionString)
	{
		ConnectionString = connectionString;
	}

	public LocadorContext(DbContextOptions<LocadorContext> options)
		: base(options)
	{
	}

	protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
	{
		optionsBuilder.UseSqlServer(ConnectionString);
	}
}