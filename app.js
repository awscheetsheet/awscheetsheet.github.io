// AWS Service Categories and Services
const serviceCategories = [
  {
    name: 'Compute',
    services: ['EC2', 'EC2 Auto Scaling', 'Elastic Load Balancing (ALB, NLB, CLB)', 'Lambda', 'Elastic Beanstalk', 'ECS', 'EKS', 'Fargate', 'Lightsail']
  },
  {
    name: 'Storage',
    services: ['S3', 'S3 Standard', 'S3 Intelligent-Tiering', 'S3 Standard-IA', 'S3 One Zone-IA', 'S3 Glacier Instant Retrieval', 'S3 Glacier Flexible Retrieval', 'S3 Glacier Deep Archive', 'EBS', 'EFS', 'FSx', 'FSx for Windows', 'FSx for Lustre', 'Storage Gateway', 'File Gateway', 'Volume Gateway', 'Tape Gateway', 'Snow Family', 'Snowcone', 'Snowball', 'Snowmobile']
  },
  {
    name: 'Databases',
    services: ['RDS', 'MySQL', 'PostgreSQL', 'MariaDB', 'Oracle', 'SQL Server', 'Aurora', 'Aurora MySQL', 'Aurora PostgreSQL', 'DynamoDB', 'ElastiCache', 'Redis', 'Memcached', 'Redshift', 'Athena', 'Neptune', 'QLDB', 'DocumentDB', 'Keyspaces']
  },
  {
    name: 'Networking & Content Delivery',
    services: ['VPC', 'Subnets', 'Internet Gateway', 'NAT Gateway', 'Route Tables', 'Security Groups', 'Network ACLs', 'VPC Peering', 'VPC Endpoints', 'Transit Gateway', 'PrivateLink', 'Direct Connect', 'VPN', 'Route 53', 'CloudFront', 'Global Accelerator']
  },
  {
    name: 'Security, Identity & Compliance',
    services: ['IAM', 'IAM Roles', 'IAM Policies', 'MFA', 'Organizations', 'KMS', 'CloudHSM', 'Secrets Manager', 'Parameter Store', 'Cognito', 'Shield', 'WAF', 'GuardDuty', 'Inspector', 'Macie']
  },
  {
    name: 'Monitoring, Logging & Management',
    services: ['CloudWatch', 'Metrics', 'Logs', 'Alarms', 'CloudTrail', 'AWS Config', 'X-Ray', 'Trusted Advisor', 'Systems Manager', 'Control Tower']
  },
  {
    name: 'Application Integration',
    services: ['SQS', 'SNS', 'EventBridge', 'Step Functions', 'API Gateway', 'AppSync', 'MQ']
  },
  {
    name: 'Migration & Transfer',
    services: ['DMS', 'Application Migration Service (MGN)', 'DataSync', 'Transfer Family', 'Migration Hub']
  },
  {
    name: 'Analytics & Big Data',
    services: ['Glue', 'EMR', 'Kinesis', 'Data Streams', 'Data Firehose', 'Data Analytics', 'Lake Formation', 'OpenSearch Service']
  },
  {
    name: 'Cost Management',
    services: ['Cost Explorer', 'Budgets', 'Savings Plans', 'Reserved Instances', 'AWS Pricing Calculator']
  },
  {
    name: 'Deployment & Infrastructure as Code',
    services: ['CloudFormation', 'CDK', 'OpsWorks', 'CodeDeploy', 'CodePipeline', 'CodeBuild']
  }
];

// Helper function to create service key from display name
function getServiceKey(serviceName) {
  return serviceName.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// AWS SAA Cheat Sheet Data
const cheatSheetData = {
  // Compute Services
  'ec2': {
    title: 'EC2 Cheat Sheet',
    items: [
      '<span class="keyword">Instance Types:</span> General Purpose (M5), Compute Optimized (C5), Memory Optimized (R5), Storage Optimized (I3)',
      '<span class="keyword">Security Groups:</span> Stateful firewall rules, act as virtual firewall for EC2 instances',
      '<span class="keyword">EBS Volumes:</span> Persistent block storage, can attach/detach, supports snapshots',
      '<span class="keyword">Instance Store:</span> Ephemeral storage, data lost on stop/terminate',
      '<span class="keyword">Placement Groups:</span> Cluster (low latency), Spread (max availability), Partition (Hadoop)',
      '<span class="keyword">Elastic IP:</span> Static IPv4 address, can be remapped between instances',
      '<span class="keyword">Spot Instances:</span> Up to 90% discount, can be interrupted with 2-minute notice',
      '<span class="keyword">Reserved Instances:</span> 1-3 year commitment, up to 75% discount vs On-Demand',
      '<span class="keyword">Dedicated Hosts:</span> Physical server dedicated to your use, BYOL licensing',
      '<span class="keyword">ENI:</span> Elastic Network Interface, can attach multiple to instance'
    ]
  },
  'ec2-auto-scaling': {
    title: 'EC2 Auto Scaling Cheat Sheet',
    items: [
      '<span class="keyword">Auto Scaling Groups:</span> Automatically launch/terminate EC2 instances based on demand',
      '<span class="keyword">Scaling Policies:</span> Target tracking, step scaling, simple scaling, scheduled scaling',
      '<span class="keyword">Health Checks:</span> EC2 status checks and ELB health checks',
      '<span class="keyword">Cooldown Period:</span> Time to wait before scaling again, prevents rapid scaling',
      '<span class="keyword">Launch Templates:</span> Versioned templates for instance configuration',
      '<span class="keyword">Lifecycle Hooks:</span> Pause instances during launch/terminate for custom actions'
    ]
  },
  'elastic-load-balancing-alb-nlb-clb': {
    title: 'Elastic Load Balancing Cheat Sheet',
    items: [
      '<span class="keyword">ALB (Application Load Balancer):</span> Layer 7, HTTP/HTTPS, path-based and host-based routing',
      '<span class="keyword">NLB (Network Load Balancer):</span> Layer 4, TCP/UDP, high performance, static IP',
      '<span class="keyword">CLB (Classic Load Balancer):</span> Legacy, supports Layer 4 and Layer 7',
      '<span class="keyword">Target Groups:</span> Register targets, health checks, routing rules',
      '<span class="keyword">Health Checks:</span> Ping protocol, port, path, healthy/unhealthy thresholds',
      '<span class="keyword">Sticky Sessions:</span> Route same user to same instance, use cookies',
      '<span class="keyword">Cross-Zone Load Balancing:</span> Distribute traffic across all AZs'
    ]
  },
  'lambda': {
    title: 'Lambda Cheat Sheet',
    items: [
      '<span class="keyword">Serverless:</span> No server management, automatic scaling, pay per request',
      '<span class="keyword">Runtime:</span> Supports Node.js, Python, Java, Go, .NET, Ruby, custom runtimes',
      '<span class="keyword">Memory:</span> 128 MB to 10 GB, CPU scales proportionally',
      '<span class="keyword">Timeout:</span> Maximum 15 minutes execution time',
      '<span class="keyword">Concurrency:</span> 1000 concurrent executions by default (can be increased)',
      '<span class="keyword">Reserved Concurrency:</span> Guarantees function capacity, prevents other functions from using',
      '<span class="keyword">Provisioned Concurrency:</span> Pre-warmed instances, eliminates cold starts',
      '<span class="keyword">Event Sources:</span> API Gateway, S3, DynamoDB, Kinesis, SNS, SQS, CloudWatch Events',
      '<span class="keyword">Environment Variables:</span> Store configuration, can use AWS Systems Manager Parameter Store',
      '<span class="keyword">Layers:</span> Share code/libraries across functions, reduces deployment package size',
      '<span class="keyword">VPC:</span> Can access VPC resources, requires ENI, may increase cold start time',
      '<span class="keyword">Dead Letter Queue:</span> SQS or SNS queue for failed invocations',
      '<span class="keyword">X-Ray:</span> Distributed tracing, debug and analyze Lambda functions'
    ]
  },
  'elastic-beanstalk': {
    title: 'Elastic Beanstalk Cheat Sheet',
    items: [
      '<span class="keyword">PaaS:</span> Platform as a Service, deploy applications without managing infrastructure',
      '<span class="keyword">Supported Platforms:</span> Java, .NET, PHP, Node.js, Python, Ruby, Go, Docker',
      '<span class="keyword">Environments:</span> Web server tier or worker tier',
      '<span class="keyword">Application Versions:</span> Versioned deployments, easy rollback',
      '<span class="keyword">Blue/Green Deployments:</span> Zero-downtime deployments',
      '<span class="keyword">Health Monitoring:</span> CloudWatch integration, automatic health checks'
    ]
  },
  'ecs': {
    title: 'ECS Cheat Sheet',
    items: [
      '<span class="keyword">Container Orchestration:</span> Run Docker containers on AWS',
      '<span class="keyword">Launch Types:</span> EC2 (manage servers) or Fargate (serverless)',
      '<span class="keyword">Task Definition:</span> Blueprint for containers, CPU, memory, networking',
      '<span class="keyword">Services:</span> Maintain desired number of tasks, load balancing, auto scaling',
      '<span class="keyword">Clusters:</span> Group of EC2 instances or Fargate capacity',
      '<span class="keyword">IAM Roles:</span> Task role (for containers), execution role (for ECS agent)',
      '<span class="keyword">Service Discovery:</span> Automatic DNS registration for tasks'
    ]
  },
  'eks': {
    title: 'EKS Cheat Sheet',
    items: [
      '<span class="keyword">Managed Kubernetes:</span> Fully managed Kubernetes control plane',
      '<span class="keyword">Worker Nodes:</span> EC2 instances or Fargate pods',
      '<span class="keyword">VPC:</span> Each cluster gets dedicated VPC',
      '<span class="keyword">IAM Integration:</span> IAM roles for service accounts (IRSA)',
      '<span class="keyword">Networking:</span> CNI plugin for VPC networking',
      '<span class="keyword">Load Balancing:</span> ALB Ingress Controller for Kubernetes services'
    ]
  },
  'fargate': {
    title: 'Fargate Cheat Sheet',
    items: [
      '<span class="keyword">Serverless Containers:</span> Run containers without managing servers',
      '<span class="keyword">ECS Fargate:</span> Serverless launch type for ECS',
      '<span class="keyword">EKS Fargate:</span> Serverless pods for EKS',
      '<span class="keyword">Pricing:</span> Pay for vCPU and memory resources used',
      '<span class="keyword">No EC2 Management:</span> No need to provision or manage EC2 instances'
    ]
  },
  'lightsail': {
    title: 'Lightsail Cheat Sheet',
    items: [
      '<span class="keyword">Simplified VPS:</span> Easy-to-use virtual private servers',
      '<span class="keyword">Fixed Pricing:</span> Predictable monthly pricing',
      '<span class="keyword">Bundles:</span> Pre-configured instances with OS and applications',
      '<span class="keyword">Use Cases:</span> Simple websites, dev/test environments, small applications'
    ]
  },
  // Storage Services
  's3': {
    title: 'S3 Cheat Sheet',
    items: [
      '<span class="keyword">Storage Classes:</span> Standard, Standard-IA, One Zone-IA, Glacier Instant Retrieval, Glacier Flexible Retrieval, Glacier Deep Archive, Intelligent-Tiering',
      '<span class="keyword">Durability:</span> 99.999999999% (11 9\'s) across all storage classes',
      '<span class="keyword">Availability:</span> Standard (99.99%), Standard-IA (99.9%), One Zone-IA (99.5%)',
      '<span class="keyword">Versioning:</span> Keep multiple versions of objects, protects against accidental deletion',
      '<span class="keyword">Lifecycle Policies:</span> Automatically transition objects between storage classes',
      '<span class="keyword">Cross-Region Replication:</span> Async replication to another region, requires versioning',
      '<span class="keyword">Presigned URLs:</span> Time-limited access to private objects without AWS credentials',
      '<span class="keyword">Static Website Hosting:</span> Host static websites directly from S3 bucket',
      '<span class="keyword">Multipart Upload:</span> Upload large files in parts, improves performance',
      '<span class="keyword">Encryption:</span> SSE-S3 (AES-256), SSE-KMS, SSE-C, client-side encryption',
      '<span class="keyword">MFA Delete:</span> Require MFA to permanently delete versioned objects',
      '<span class="keyword">Object Lock:</span> WORM (Write Once Read Many) compliance mode'
    ]
  },
  's3-standard': {
    title: 'S3 Standard Cheat Sheet',
    items: [
      '<span class="keyword">General Purpose:</span> Frequently accessed data, 99.99% availability',
      '<span class="keyword">Use Cases:</span> Content distribution, mobile apps, big data analytics',
      '<span class="keyword">Durability:</span> 99.999999999% (11 9\'s)',
      '<span class="keyword">Low Latency:</span> Millisecond access time'
    ]
  },
  's3-intelligent-tiering': {
    title: 'S3 Intelligent-Tiering Cheat Sheet',
    items: [
      '<span class="keyword">Automatic Optimization:</span> Automatically moves objects between access tiers',
      '<span class="keyword">Access Tiers:</span> Frequent Access, Infrequent Access, Archive, Deep Archive',
      '<span class="keyword">Monitoring Fee:</span> Small monthly monitoring fee per object',
      '<span class="keyword">Use Case:</span> Unknown or changing access patterns'
    ]
  },
  's3-standard-ia': {
    title: 'S3 Standard-IA Cheat Sheet',
    items: [
      '<span class="keyword">Infrequent Access:</span> Lower cost for infrequently accessed data',
      '<span class="keyword">Availability:</span> 99.9% availability SLA',
      '<span class="keyword">Minimum Billable:</span> 128 KB minimum object size, 30-day minimum storage duration',
      '<span class="keyword">Retrieval Fee:</span> Per GB retrieval fee'
    ]
  },
  's3-one-zone-ia': {
    title: 'S3 One Zone-IA Cheat Sheet',
    items: [
      '<span class="keyword">Single AZ:</span> Stored in one availability zone',
      '<span class="keyword">Lower Cost:</span> 20% cheaper than Standard-IA',
      '<span class="keyword">Availability:</span> 99.5% availability SLA',
      '<span class="keyword">Use Case:</span> Secondary backup copies, recreatable data'
    ]
  },
  's3-glacier-instant-retrieval': {
    title: 'S3 Glacier Instant Retrieval Cheat Sheet',
    items: [
      '<span class="keyword">Archive Storage:</span> Lowest cost archive with millisecond retrieval',
      '<span class="keyword">Retrieval Time:</span> Instant (milliseconds)',
      '<span class="keyword">Minimum Duration:</span> 90-day minimum storage duration',
      '<span class="keyword">Use Case:</span> Archive data with immediate access needs'
    ]
  },
  's3-glacier-flexible-retrieval': {
    title: 'S3 Glacier Flexible Retrieval Cheat Sheet',
    items: [
      '<span class="keyword">Archive Storage:</span> Low-cost archive for long-term backup',
      '<span class="keyword">Retrieval Options:</span> Expedited (1-5 min), Standard (3-5 hours), Bulk (5-12 hours)',
      '<span class="keyword">Minimum Duration:</span> 90-day minimum storage duration',
      '<span class="keyword">Use Case:</span> Backup, disaster recovery, archives'
    ]
  },
  's3-glacier-deep-archive': {
    title: 'S3 Glacier Deep Archive Cheat Sheet',
    items: [
      '<span class="keyword">Lowest Cost:</span> Lowest cost storage class in S3',
      '<span class="keyword">Retrieval Time:</span> Standard (12 hours) or Bulk (48 hours)',
      '<span class="keyword">Minimum Duration:</span> 180-day minimum storage duration',
      '<span class="keyword">Use Case:</span> Long-term retention, compliance archives'
    ]
  },
  'ebs': {
    title: 'EBS Cheat Sheet',
    items: [
      '<span class="keyword">Block Storage:</span> Persistent block-level storage for EC2',
      '<span class="keyword">Volume Types:</span> gp3 (general purpose), gp2 (general purpose SSD), io1/io2 (provisioned IOPS), st1 (throughput optimized), sc1 (cold HDD)',
      '<span class="keyword">Snapshots:</span> Point-in-time backups, incremental, stored in S3',
      '<span class="keyword">Encryption:</span> Encryption at rest using KMS, encryption in transit',
      '<span class="keyword">Multi-Attach:</span> io1/io2 can attach to multiple instances (same AZ)',
      '<span class="keyword">Resizing:</span> Can increase size and change type without downtime'
    ]
  },
  'efs': {
    title: 'EFS Cheat Sheet',
    items: [
      '<span class="keyword">File Storage:</span> Managed NFS file system for EC2',
      '<span class="keyword">Multi-AZ:</span> Automatically replicated across multiple AZs',
      '<span class="keyword">Performance Modes:</span> General Purpose (low latency), Max I/O (higher throughput)',
      '<span class="keyword">Throughput Modes:</span> Bursting (scales with size), Provisioned (set throughput)',
      '<span class="keyword">Access:</span> Mount targets in VPC subnets, security groups',
      '<span class="keyword">Encryption:</span> Encryption at rest and in transit'
    ]
  },
  'fsx': {
    title: 'FSx Cheat Sheet',
    items: [
      '<span class="keyword">Managed File Systems:</span> Fully managed file systems',
      '<span class="keyword">FSx for Windows:</span> Windows Server Message Block (SMB) file system',
      '<span class="keyword">FSx for Lustre:</span> High-performance file system for HPC workloads',
      '<span class="keyword">Integration:</span> Integrates with S3, can be used as data repository'
    ]
  },
  'fsx-for-windows': {
    title: 'FSx for Windows Cheat Sheet',
    items: [
      '<span class="keyword">SMB Protocol:</span> Windows-compatible file system',
      '<span class="keyword">Active Directory:</span> Integrates with AWS Managed Microsoft AD or on-premises AD',
      '<span class="keyword">Backup:</span> Automatic daily backups, point-in-time restore',
      '<span class="keyword">Multi-AZ:</span> Available in Multi-AZ deployment option',
      '<span class="keyword">Use Case:</span> Windows applications, home directories, Microsoft SQL Server'
    ]
  },
  'fsx-for-lustre': {
    title: 'FSx for Lustre Cheat Sheet',
    items: [
      '<span class="keyword">High Performance:</span> Sub-millisecond latencies, hundreds of GB/s throughput',
      '<span class="keyword">S3 Integration:</span> Can link to S3 bucket, automatic data sync',
      '<span class="keyword">Deployment Types:</span> Persistent (long-term) or Scratch (temporary)',
      '<span class="keyword">Use Case:</span> High-performance computing, machine learning, media processing'
    ]
  },
  'storage-gateway': {
    title: 'Storage Gateway Cheat Sheet',
    items: [
      '<span class="keyword">Hybrid Storage:</span> Connect on-premises to AWS cloud storage',
      '<span class="keyword">File Gateway:</span> NFS/SMB interface to S3',
      '<span class="keyword">Volume Gateway:</span> iSCSI interface, cached volumes or stored volumes',
      '<span class="keyword">Tape Gateway:</span> Virtual tape library (VTL) interface to S3/Glacier'
    ]
  },
  'file-gateway': {
    title: 'File Gateway Cheat Sheet',
    items: [
      '<span class="keyword">NFS/SMB:</span> File-based interface to S3',
      '<span class="keyword">Local Cache:</span> Frequently accessed data cached locally',
      '<span class="keyword">Use Case:</span> File shares, backup to S3, content distribution'
    ]
  },
  'volume-gateway': {
    title: 'Volume Gateway Cheat Sheet',
    items: [
      '<span class="keyword">iSCSI:</span> Block storage interface',
      '<span class="keyword">Cached Volumes:</span> Primary data in S3, frequently accessed data cached locally',
      '<span class="keyword">Stored Volumes:</span> Primary data stored locally, asynchronously backed up to S3',
      '<span class="keyword">Use Case:</span> Backup, disaster recovery, migration'
    ]
  },
  'tape-gateway': {
    title: 'Tape Gateway Cheat Sheet',
    items: [
      '<span class="keyword">VTL:</span> Virtual tape library interface',
      '<span class="keyword">Backup Software:</span> Works with existing backup software (Veeam, Backup Exec)',
      '<span class="keyword">Virtual Tapes:</span> Stored in S3 or Glacier',
      '<span class="keyword">Use Case:</span> Replace physical tape infrastructure'
    ]
  },
  'snow-family': {
    title: 'Snow Family Cheat Sheet',
    items: [
      '<span class="keyword">Data Transfer:</span> Physical data transfer devices for large-scale data migration',
      '<span class="keyword">Snowcone:</span> Smallest device, 8 TB storage, edge computing',
      '<span class="keyword">Snowball:</span> 50-80 TB storage, faster than internet transfer',
      '<span class="keyword">Snowmobile:</span> Exabyte-scale data transfer, 100 PB capacity',
      '<span class="keyword">Encryption:</span> 256-bit encryption, tamper-resistant'
    ]
  },
  'snowcone': {
    title: 'Snowcone Cheat Sheet',
    items: [
      '<span class="keyword">Smallest Device:</span> 8 TB usable storage, portable',
      '<span class="keyword">Edge Computing:</span> Can run EC2 instances and Lambda functions',
      '<span class="keyword">Use Case:</span> Edge locations, remote offices, data collection'
    ]
  },
  'snowball': {
    title: 'Snowball Cheat Sheet',
    items: [
      '<span class="keyword">Storage:</span> Snowball Edge Storage Optimized (80 TB) or Compute Optimized (42 TB)',
      '<span class="keyword">Compute:</span> Can run EC2 instances and Lambda functions',
      '<span class="keyword">Use Case:</span> Large data migrations, one-time transfers, disconnected environments'
    ]
  },
  'snowmobile': {
    title: 'Snowmobile Cheat Sheet',
    items: [
      '<span class="keyword">Exabyte Scale:</span> 100 PB capacity per truck',
      '<span class="keyword">Use Case:</span> Massive data center migrations, exabyte-scale transfers',
      '<span class="keyword">Security:</span> GPS tracking, 24/7 video surveillance, tamper-resistant'
    ]
  },
  // Database Services
  'rds': {
    title: 'RDS Cheat Sheet',
    items: [
      '<span class="keyword">Database Engines:</span> MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Aurora',
      '<span class="keyword">Multi-AZ:</span> Synchronous replication for high availability, automatic failover',
      '<span class="keyword">Read Replicas:</span> Asynchronous replication, read scaling, cross-region DR',
      '<span class="keyword">Backup:</span> Automated daily backups, 7-day retention (up to 35 days), point-in-time recovery',
      '<span class="keyword">Snapshot:</span> Manual backup, retained until deleted, can copy across regions',
      '<span class="keyword">Encryption:</span> Encryption at rest (KMS), encryption in transit (SSL/TLS)',
      '<span class="keyword">Parameter Groups:</span> Database configuration settings, engine-specific',
      '<span class="keyword">Option Groups:</span> Additional features (Oracle Advanced Security, SQL Server features)',
      '<span class="keyword">Aurora:</span> MySQL/PostgreSQL compatible, 6 copies across 3 AZs, auto-scaling storage',
      '<span class="keyword">Aurora Serverless:</span> Auto-scaling, on-demand, pay per use, good for unpredictable workloads',
      '<span class="keyword">RDS Proxy:</span> Connection pooling, reduces database load, improves scalability',
      '<span class="keyword">Performance Insights:</span> Database performance monitoring, identifies bottlenecks'
    ]
  },
  'mysql': {
    title: 'MySQL Cheat Sheet',
    items: [
      '<span class="keyword">RDS MySQL:</span> Managed MySQL database service',
      '<span class="keyword">Versions:</span> Supports MySQL 5.7 and 8.0',
      '<span class="keyword">Storage:</span> Up to 64 TB storage, auto-scaling',
      '<span class="keyword">Backup:</span> Automated backups, point-in-time recovery'
    ]
  },
  'postgresql': {
    title: 'PostgreSQL Cheat Sheet',
    items: [
      '<span class="keyword">RDS PostgreSQL:</span> Managed PostgreSQL database service',
      '<span class="keyword">Versions:</span> Supports PostgreSQL 11, 12, 13, 14, 15',
      '<span class="keyword">Extensions:</span> Supports many PostgreSQL extensions',
      '<span class="keyword">Storage:</span> Up to 64 TB storage, auto-scaling'
    ]
  },
  'mariadb': {
    title: 'MariaDB Cheat Sheet',
    items: [
      '<span class="keyword">RDS MariaDB:</span> Managed MariaDB database service',
      '<span class="keyword">MySQL Compatible:</span> Drop-in replacement for MySQL',
      '<span class="keyword">Storage:</span> Up to 64 TB storage'
    ]
  },
  'oracle': {
    title: 'Oracle Cheat Sheet',
    items: [
      '<span class="keyword">RDS Oracle:</span> Managed Oracle database service',
      '<span class="keyword">Licensing:</span> Bring Your Own License (BYOL) or License Included',
      '<span class="keyword">Versions:</span> Supports Oracle 12c, 19c',
      '<span class="keyword">Storage:</span> Up to 64 TB storage'
    ]
  },
  'sql-server': {
    title: 'SQL Server Cheat Sheet',
    items: [
      '<span class="keyword">RDS SQL Server:</span> Managed SQL Server database service',
      '<span class="keyword">Editions:</span> Express, Web, Standard, Enterprise',
      '<span class="keyword">Licensing:</span> License Included or BYOL',
      '<span class="keyword">Versions:</span> Supports SQL Server 2014, 2016, 2017, 2019'
    ]
  },
  'aurora': {
    title: 'Aurora Cheat Sheet',
    items: [
      '<span class="keyword">MySQL/PostgreSQL Compatible:</span> Drop-in replacement for MySQL and PostgreSQL',
      '<span class="keyword">Storage:</span> Auto-scaling from 10 GB to 128 TB, 6 copies across 3 AZs',
      '<span class="keyword">Performance:</span> Up to 5x better performance than MySQL, 3x better than PostgreSQL',
      '<span class="keyword">Backup:</span> Continuous backup to S3, point-in-time recovery',
      '<span class="keyword">Read Replicas:</span> Up to 15 read replicas, automatic failover',
      '<span class="keyword">Serverless:</span> Aurora Serverless v2 for auto-scaling'
    ]
  },
  'aurora-mysql': {
    title: 'Aurora MySQL Cheat Sheet',
    items: [
      '<span class="keyword">MySQL Compatible:</span> Compatible with MySQL 5.7 and 8.0',
      '<span class="keyword">Performance:</span> Up to 5x better performance than MySQL',
      '<span class="keyword">Storage:</span> Auto-scaling, 6 copies across 3 AZs'
    ]
  },
  'aurora-postgresql': {
    title: 'Aurora PostgreSQL Cheat Sheet',
    items: [
      '<span class="keyword">PostgreSQL Compatible:</span> Compatible with PostgreSQL 11, 12, 13, 14, 15',
      '<span class="keyword">Performance:</span> Up to 3x better performance than PostgreSQL',
      '<span class="keyword">Storage:</span> Auto-scaling, 6 copies across 3 AZs'
    ]
  },
  'dynamodb': {
    title: 'DynamoDB Cheat Sheet',
    items: [
      '<span class="keyword">NoSQL Database:</span> Fully managed NoSQL database service',
      '<span class="keyword">Tables:</span> Collections of items, items have attributes',
      '<span class="keyword">Primary Key:</span> Partition key or partition key + sort key',
      '<span class="keyword">Capacity Modes:</span> Provisioned (set capacity) or On-Demand (auto-scaling)',
      '<span class="keyword">Global Tables:</span> Multi-region, multi-active replication',
      '<span class="keyword">Streams:</span> Time-ordered sequence of item-level changes',
      '<span class="keyword">DAX:</span> DynamoDB Accelerator, in-memory caching, microsecond latency',
      '<span class="keyword">TTL:</span> Time To Live, automatically delete expired items',
      '<span class="keyword">Backup:</span> On-demand backups and point-in-time recovery',
      '<span class="keyword">Encryption:</span> Encryption at rest (KMS) and in transit'
    ]
  },
  'elasticache': {
    title: 'ElastiCache Cheat Sheet',
    items: [
      '<span class="keyword">In-Memory Cache:</span> Managed Redis or Memcached',
      '<span class="keyword">Use Cases:</span> Caching, session stores, real-time analytics',
      '<span class="keyword">Redis:</span> Advanced data structures, replication, persistence',
      '<span class="keyword">Memcached:</span> Simple caching, multi-threaded, no persistence',
      '<span class="keyword">Cluster Mode:</span> Redis cluster mode for horizontal scaling',
      '<span class="keyword">Multi-AZ:</span> Automatic failover for high availability'
    ]
  },
  'redis': {
    title: 'Redis Cheat Sheet',
    items: [
      '<span class="keyword">ElastiCache Redis:</span> Managed Redis service',
      '<span class="keyword">Data Structures:</span> Strings, lists, sets, sorted sets, hashes',
      '<span class="keyword">Replication:</span> Multi-AZ with automatic failover',
      '<span class="keyword">Persistence:</span> RDB snapshots and AOF (Append Only File)',
      '<span class="keyword">Cluster Mode:</span> Horizontal scaling across multiple nodes'
    ]
  },
  'memcached': {
    title: 'Memcached Cheat Sheet',
    items: [
      '<span class="keyword">ElastiCache Memcached:</span> Managed Memcached service',
      '<span class="keyword">Simple Caching:</span> Key-value store, no persistence',
      '<span class="keyword">Multi-Threaded:</span> Better performance for simple caching',
      '<span class="keyword">Use Case:</span> Simple caching scenarios, no advanced features needed'
    ]
  },
  'redshift': {
    title: 'Redshift Cheat Sheet',
    items: [
      '<span class="keyword">Data Warehouse:</span> Fully managed petabyte-scale data warehouse',
      '<span class="keyword">Columnar Storage:</span> Optimized for analytical queries',
      '<span class="keyword">Node Types:</span> Dense Compute (SSD) or Dense Storage (HDD)',
      '<span class="keyword">Clusters:</span> Leader node (query coordination) and compute nodes',
      '<span class="keyword">Spectrum:</span> Query data directly from S3 without loading into Redshift',
      '<span class="keyword">Backup:</span> Automated backups, 1-day retention (up to 35 days)',
      '<span class="keyword">Encryption:</span> Encryption at rest (KMS) and in transit (SSL)'
    ]
  },
  'athena': {
    title: 'Athena Cheat Sheet',
    items: [
      '<span class="keyword">Serverless Analytics:</span> Query data in S3 using SQL',
      '<span class="keyword">Pricing:</span> Pay per query, based on data scanned',
      '<span class="keyword">Data Formats:</span> CSV, JSON, Parquet, ORC, Avro',
      '<span class="keyword">Partitioning:</span> Partition data to reduce costs and improve performance',
      '<span class="keyword">Integration:</span> Works with Glue Data Catalog for schema management',
      '<span class="keyword">Use Case:</span> Ad-hoc queries, log analysis, data exploration'
    ]
  },
  'neptune': {
    title: 'Neptune Cheat Sheet',
    items: [
      '<span class="keyword">Graph Database:</span> Fully managed graph database service',
      '<span class="keyword">Query Languages:</span> Gremlin (property graph) or SPARQL (RDF)',
      '<span class="keyword">Use Cases:</span> Social networks, recommendation engines, fraud detection',
      '<span class="keyword">Storage:</span> Up to 64 TB, automatically replicated across 3 AZs',
      '<span class="keyword">Backup:</span> Continuous backup to S3, point-in-time recovery'
    ]
  },
  'qldb': {
    title: 'QLDB Cheat Sheet',
    items: [
      '<span class="keyword">Ledger Database:</span> Fully managed immutable ledger database',
      '<span class="keyword">Immutable:</span> Cannot delete or modify data, only append',
      '<span class="keyword">Cryptographic Verification:</span> Cryptographically verifiable history',
      '<span class="keyword">Use Cases:</span> Financial records, supply chain, registrations',
      '<span class="keyword">Query Language:</span> PartiQL (SQL-compatible)'
    ]
  },
  'documentdb': {
    title: 'DocumentDB Cheat Sheet',
    items: [
      '<span class="keyword">MongoDB Compatible:</span> MongoDB-compatible document database',
      '<span class="keyword">Storage:</span> Auto-scaling from 10 GB to 64 TB',
      '<span class="keyword">Replication:</span> 6 copies across 3 AZs, automatic failover',
      '<span class="keyword">Backup:</span> Continuous backup, point-in-time recovery',
      '<span class="keyword">Use Case:</span> Content management, catalogs, user profiles'
    ]
  },
  'keyspaces': {
    title: 'Keyspaces Cheat Sheet',
    items: [
      '<span class="keyword">Apache Cassandra Compatible:</span> Managed Cassandra-compatible database',
      '<span class="keyword">Serverless:</span> Auto-scaling, pay for what you use',
      '<span class="keyword">Multi-Region:</span> Built-in multi-region replication',
      '<span class="keyword">Use Case:</span> Time-series data, IoT applications, high-scale applications'
    ]
  },
  // Networking Services
  'vpc': {
    title: 'VPC Cheat Sheet',
    items: [
      '<span class="keyword">VPC:</span> Virtual Private Cloud, isolated network in AWS cloud',
      '<span class="keyword">Subnets:</span> Logical subdivision of VPC CIDR, public or private',
      '<span class="keyword">Internet Gateway (IGW):</span> Horizontally scaled, redundant, allows internet access',
      '<span class="keyword">NAT Gateway:</span> Managed NAT service, allows private subnets outbound internet',
      '<span class="keyword">NAT Instance:</span> EC2 instance providing NAT, must manage yourself',
      '<span class="keyword">Route Tables:</span> Control traffic routing, each subnet has one route table',
      '<span class="keyword">Security Groups:</span> Stateful firewall at instance level, default deny all',
      '<span class="keyword">NACLs:</span> Stateless firewall at subnet level, explicit allow/deny rules',
      '<span class="keyword">VPC Peering:</span> Connect two VPCs, non-transitive, same or cross-region',
      '<span class="keyword">VPC Endpoints:</span> Private connection to AWS services (Gateway or Interface)',
      '<span class="keyword">VPN:</span> Site-to-Site VPN connects on-premises to VPC via IPsec',
      '<span class="keyword">Direct Connect:</span> Dedicated network connection from on-premises to AWS',
      '<span class="keyword">Transit Gateway:</span> Hub-and-spoke model, connects VPCs and on-premises networks'
    ]
  },
  'subnets': {
    title: 'Subnets Cheat Sheet',
    items: [
      '<span class="keyword">Public Subnet:</span> Has route to Internet Gateway, resources can have public IPs',
      '<span class="keyword">Private Subnet:</span> No route to Internet Gateway, uses NAT Gateway for outbound',
      '<span class="keyword">CIDR Blocks:</span> Subnet must fit within VPC CIDR, cannot overlap',
      '<span class="keyword">AZ:</span> Each subnet is in one Availability Zone',
      '<span class="keyword">Route Table:</span> Each subnet must be associated with one route table'
    ]
  },
  'internet-gateway': {
    title: 'Internet Gateway Cheat Sheet',
    items: [
      '<span class="keyword">IGW:</span> Horizontally scaled, redundant, managed service',
      '<span class="keyword">Public Access:</span> Allows resources in public subnets to access internet',
      '<span class="keyword">One Per VPC:</span> One IGW can be attached to one VPC',
      '<span class="keyword">Route Table:</span> Add route 0.0.0.0/0 -> IGW for public subnets'
    ]
  },
  'nat-gateway': {
    title: 'NAT Gateway Cheat Sheet',
    items: [
      '<span class="keyword">Managed NAT:</span> Managed NAT service, highly available',
      '<span class="keyword">Elastic IP:</span> Requires Elastic IP address',
      '<span class="keyword">AZ:</span> Created in specific AZ, use multiple for high availability',
      '<span class="keyword">Private Subnets:</span> Allows private subnets outbound internet access',
      '<span class="keyword">Pricing:</span> Charged per hour and per GB processed'
    ]
  },
  'route-tables': {
    title: 'Route Tables Cheat Sheet',
    items: [
      '<span class="keyword">Routing:</span> Control where network traffic is directed',
      '<span class="keyword">Main Route Table:</span> Default route table for VPC',
      '<span class="keyword">Custom Route Tables:</span> Create custom route tables for subnets',
      '<span class="keyword">Routes:</span> Destination CIDR and target (IGW, NAT, VPC peering, etc.)',
      '<span class="keyword">Subnet Association:</span> Each subnet associated with one route table'
    ]
  },
  'security-groups': {
    title: 'Security Groups Cheat Sheet',
    items: [
      '<span class="keyword">Stateful Firewall:</span> Return traffic automatically allowed',
      '<span class="keyword">Instance Level:</span> Applied at EC2 instance, ENI, RDS, Lambda level',
      '<span class="keyword">Default Deny:</span> All inbound denied by default, all outbound allowed',
      '<span class="keyword">Rules:</span> Allow rules only, specify protocol, port, source/destination',
      '<span class="keyword">Multiple SGs:</span> Can attach multiple security groups to instance'
    ]
  },
  'network-acls': {
    title: 'Network ACLs Cheat Sheet',
    items: [
      '<span class="keyword">Stateless Firewall:</span> Must explicitly allow return traffic',
      '<span class="keyword">Subnet Level:</span> Applied at subnet level',
      '<span class="keyword">Rules:</span> Numbered rules, evaluated in order, first match wins',
      '<span class="keyword">Default ACL:</span> Default allows all traffic, custom ACL denies all by default',
      '<span class="keyword">Ephemeral Ports:</span> Must allow ephemeral ports for return traffic'
    ]
  },
  'vpc-peering': {
    title: 'VPC Peering Cheat Sheet',
    items: [
      '<span class="keyword">VPC Connection:</span> Connect two VPCs using private IP addresses',
      '<span class="keyword">Non-Transitive:</span> Peering is not transitive, must peer directly',
      '<span class="keyword">CIDR:</span> VPC CIDR blocks must not overlap',
      '<span class="keyword">Cross-Region:</span> Can peer VPCs in different regions',
      '<span class="keyword">Route Tables:</span> Must add routes in both VPCs route tables'
    ]
  },
  'vpc-endpoints': {
    title: 'VPC Endpoints Cheat Sheet',
    items: [
      '<span class="keyword">Private Connection:</span> Private connection to AWS services without internet',
      '<span class="keyword">Gateway Endpoints:</span> For S3 and DynamoDB, free, add route to route table',
      '<span class="keyword">Interface Endpoints:</span> Powered by PrivateLink, ENI in your subnet, pay per hour',
      '<span class="keyword">Use Case:</span> Access AWS services without internet gateway or NAT'
    ]
  },
  'transit-gateway': {
    title: 'Transit Gateway Cheat Sheet',
    items: [
      '<span class="keyword">Hub-and-Spoke:</span> Central hub connecting VPCs and on-premises networks',
      '<span class="keyword">Transitive:</span> Transit Gateway is transitive, VPCs can communicate',
      '<span class="keyword">Route Tables:</span> Can create multiple route tables for segmentation',
      '<span class="keyword">Attachments:</span> Attach VPCs, VPNs, Direct Connect gateways',
      '<span class="keyword">Cross-Region:</span> Can peer Transit Gateways across regions'
    ]
  },
  'privatelink': {
    title: 'PrivateLink Cheat Sheet',
    items: [
      '<span class="keyword">Private Connectivity:</span> Private connection to services in other VPCs',
      '<span class="keyword">VPC Endpoint Services:</span> Expose your service to other VPCs',
      '<span class="keyword">Interface Endpoints:</span> Connect to AWS services or VPC endpoint services',
      '<span class="keyword">No Internet:</span> Traffic stays on AWS network, no internet gateway needed',
      '<span class="keyword">Use Case:</span> Share services securely across VPCs or accounts'
    ]
  },
  'direct-connect': {
    title: 'Direct Connect Cheat Sheet',
    items: [
      '<span class="keyword">Dedicated Connection:</span> Dedicated network connection from on-premises to AWS',
      '<span class="keyword">Speeds:</span> 1 Gbps or 10 Gbps connections',
      '<span class="keyword">Virtual Interfaces:</span> Private VIF (VPC) or Public VIF (AWS services)',
      '<span class="keyword">DX Gateway:</span> Connect multiple VPCs to single Direct Connect',
      '<span class="keyword">Redundancy:</span> Use multiple connections for high availability'
    ]
  },
  'vpn': {
    title: 'VPN Cheat Sheet',
    items: [
      '<span class="keyword">Site-to-Site VPN:</span> Connect on-premises network to VPC via IPsec',
      '<span class="keyword">Virtual Private Gateway:</span> VPN gateway on AWS side',
      '<span class="keyword">Customer Gateway:</span> VPN device on customer side',
      '<span class="keyword">IPsec:</span> Industry-standard IPsec VPN connection',
      '<span class="keyword">Use Case:</span> Secure connection over internet, backup to Direct Connect'
    ]
  },
  'route-53': {
    title: 'Route 53 Cheat Sheet',
    items: [
      '<span class="keyword">DNS Service:</span> Scalable Domain Name System (DNS) web service',
      '<span class="keyword">Record Types:</span> A, AAAA, CNAME, MX, TXT, PTR, SRV, NS, SOA',
      '<span class="keyword">Routing Policies:</span> Simple, Weighted, Latency-based, Failover, Geolocation, Geoproximity, Multivalue',
      '<span class="keyword">Health Checks:</span> Monitor health of resources, automatic failover',
      '<span class="keyword">Private Hosted Zones:</span> DNS for VPCs, resolve internal resources',
      '<span class="keyword">Traffic Flow:</span> Visual editor for complex routing policies'
    ]
  },
  'cloudfront': {
    title: 'CloudFront Cheat Sheet',
    items: [
      '<span class="keyword">CDN:</span> Content Delivery Network, global edge locations, low latency',
      '<span class="keyword">Origins:</span> S3 bucket, EC2, ELB, or any HTTP server',
      '<span class="keyword">Distributions:</span> Web (HTTP/HTTPS) or RTMP (media streaming)',
      '<span class="keyword">Edge Locations:</span> Cache content closer to users, 400+ locations worldwide',
      '<span class="keyword">TTL:</span> Time To Live, how long objects cached at edge',
      '<span class="keyword">Invalidation:</span> Remove cached objects before TTL expires',
      '<span class="keyword">Signed URLs:</span> Time-limited access to private content, single object',
      '<span class="keyword">Signed Cookies:</span> Time-limited access to multiple private objects',
      '<span class="keyword">Origin Access Identity (OAI):</span> Restrict S3 bucket access to CloudFront only',
      '<span class="keyword">Origin Access Control (OAC):</span> Newer replacement for OAI, works with S3 bucket policies',
      '<span class="keyword">Geo-Restriction:</span> Allow or block access by geographic location',
      '<span class="keyword">Field-Level Encryption:</span> Encrypt sensitive data end-to-end',
      '<span class="keyword">Lambda@Edge:</span> Run Lambda functions at edge locations, customize content'
    ]
  },
  'global-accelerator': {
    title: 'Global Accelerator Cheat Sheet',
    items: [
      '<span class="keyword">Network Acceleration:</span> Improve availability and performance of applications',
      '<span class="keyword">Static IPs:</span> Two static anycast IP addresses',
      '<span class="keyword">Edge Locations:</span> Routes traffic to optimal AWS edge location',
      '<span class="keyword">Health Checks:</span> Automatic failover to healthy endpoints',
      '<span class="keyword">Use Case:</span> Improve performance for global users, failover between regions'
    ]
  },
  // Security Services
  'iam': {
    title: 'IAM Cheat Sheet',
    items: [
      '<span class="keyword">Users:</span> Individual accounts for people or applications',
      '<span class="keyword">Groups:</span> Collections of users, easier permission management',
      '<span class="keyword">Roles:</span> Assumed by users, services, or applications, temporary credentials',
      '<span class="keyword">Policies:</span> JSON documents defining permissions (identity-based or resource-based)',
      '<span class="keyword">Least Privilege:</span> Grant minimum permissions needed to perform tasks',
      '<span class="keyword">Policy Types:</span> Managed (AWS or customer), Inline (attached directly)',
      '<span class="keyword">Access Keys:</span> Programmatic access (Access Key ID + Secret Access Key)',
      '<span class="keyword">MFA:</span> Multi-Factor Authentication adds extra security layer',
      '<span class="keyword">IAM Roles:</span> Preferred over access keys, temporary credentials, no long-term keys',
      '<span class="keyword">AssumeRole:</span> Switch roles, cross-account access, session duration up to 12 hours',
      '<span class="keyword">Policy Conditions:</span> IP restrictions, time-based, MFA requirement, source IP',
      '<span class="keyword">IAM Access Analyzer:</span> Identifies resources shared externally, unused permissions'
    ]
  },
  'iam-roles': {
    title: 'IAM Roles Cheat Sheet',
    items: [
      '<span class="keyword">Temporary Credentials:</span> Roles provide temporary security credentials',
      '<span class="keyword">Assume Role:</span> Users, services, or applications can assume roles',
      '<span class="keyword">Trust Policy:</span> Defines who can assume the role',
      '<span class="keyword">Service Roles:</span> Roles assumed by AWS services',
      '<span class="keyword">Cross-Account Access:</span> Allow access from other AWS accounts'
    ]
  },
  'iam-policies': {
    title: 'IAM Policies Cheat Sheet',
    items: [
      '<span class="keyword">JSON Documents:</span> Policies written in JSON format',
      '<span class="keyword">Effect:</span> Allow or Deny',
      '<span class="keyword">Action:</span> API actions (e.g., s3:GetObject)',
      '<span class="keyword">Resource:</span> ARN of resources the policy applies to',
      '<span class="keyword">Condition:</span> Additional conditions (IP, time, MFA, etc.)',
      '<span class="keyword">Managed Policies:</span> Reusable policies managed by AWS or customer',
      '<span class="keyword">Inline Policies:</span> Policies embedded directly in principal'
    ]
  },
  'mfa': {
    title: 'MFA Cheat Sheet',
    items: [
      '<span class="keyword">Multi-Factor Authentication:</span> Additional security layer beyond password',
      '<span class="keyword">Virtual MFA:</span> Software-based (Google Authenticator, Authy)',
      '<span class="keyword">Hardware MFA:</span> Physical device (Gemalto)',
      '<span class="keyword">U2F Security Key:</span> Hardware security key (YubiKey)',
      '<span class="keyword">Root Account:</span> MFA strongly recommended for root account',
      '<span class="keyword">IAM Users:</span> Can require MFA for IAM users'
    ]
  },
  'organizations': {
    title: 'Organizations Cheat Sheet',
    items: [
      '<span class="keyword">Account Management:</span> Centrally manage multiple AWS accounts',
      '<span class="keyword">Organizational Units (OUs):</span> Group accounts hierarchically',
      '<span class="keyword">Service Control Policies (SCPs):</span> Centralized permissions management',
      '<span class="keyword">Consolidated Billing:</span> Single bill for all accounts',
      '<span class="keyword">Account Creation:</span> Automate account creation',
      '<span class="keyword">Tag Policies:</span> Enforce tagging standards across accounts'
    ]
  },
  'kms': {
    title: 'KMS Cheat Sheet',
    items: [
      '<span class="keyword">Key Management:</span> Managed encryption key service',
      '<span class="keyword">CMK:</span> Customer Master Keys, can be AWS-managed or customer-managed',
      '<span class="keyword">Encryption:</span> Encrypt/decrypt data up to 4 KB, generate data keys for larger data',
      '<span class="keyword">Key Policies:</span> Control who can use keys, IAM policies also apply',
      '<span class="keyword">Key Rotation:</span> Automatic rotation for AWS-managed keys, manual for customer-managed',
      '<span class="keyword">Regional:</span> Keys are region-specific, cannot be used across regions',
      '<span class="keyword">Audit:</span> CloudTrail logs all KMS API calls'
    ]
  },
  'cloudhsm': {
    title: 'CloudHSM Cheat Sheet',
    items: [
      '<span class="keyword">Hardware Security Module:</span> Dedicated hardware for key storage',
      '<span class="keyword">Single-Tenant:</span> Dedicated HSM appliance, not shared',
      '<span class="keyword">FIPS 140-2 Level 3:</span> Certified hardware security module',
      '<span class="keyword">Key Management:</span> You manage keys, AWS manages hardware',
      '<span class="keyword">Use Case:</span> Compliance requirements, regulatory needs'
    ]
  },
  'secrets-manager': {
    title: 'Secrets Manager Cheat Sheet',
    items: [
      '<span class="keyword">Secrets Storage:</span> Store and manage secrets (passwords, API keys, tokens)',
      '<span class="keyword">Automatic Rotation:</span> Automatically rotate secrets for RDS, Redshift, DocumentDB',
      '<span class="keyword">Encryption:</span> Encrypted at rest using KMS',
      '<span class="keyword">Integration:</span> Integrates with Lambda, RDS, and other services',
      '<span class="keyword">Pricing:</span> Pay per secret per month and per API call'
    ]
  },
  'parameter-store': {
    title: 'Parameter Store Cheat Sheet',
    items: [
      '<span class="keyword">Configuration Management:</span> Store configuration data and secrets',
      '<span class="keyword">Standard Parameters:</span> Free, 4 KB limit',
      '<span class="keyword">Advanced Parameters:</span> KMS encryption, larger values, higher throughput',
      '<span class="keyword">Hierarchical:</span> Organize parameters using paths (/dev/db/password)',
      '<span class="keyword">Integration:</span> Integrates with Systems Manager, Lambda, EC2',
      '<span class="keyword">Versioning:</span> Track parameter versions'
    ]
  },
  'cognito': {
    title: 'Cognito Cheat Sheet',
    items: [
      '<span class="keyword">User Pools:</span> User directory, sign-up/sign-in, MFA, password policies',
      '<span class="keyword">Identity Pools:</span> Federated identities, temporary AWS credentials',
      '<span class="keyword">Federation:</span> Federate with SAML, OIDC, Facebook, Google, Amazon',
      '<span class="keyword">MFA:</span> SMS or TOTP-based multi-factor authentication',
      '<span class="keyword">Use Case:</span> User authentication and authorization for applications'
    ]
  },
  'shield': {
    title: 'Shield Cheat Sheet',
    items: [
      '<span class="keyword">DDoS Protection:</span> Managed DDoS protection service',
      '<span class="keyword">Shield Standard:</span> Free, automatic protection for all AWS customers',
      '<span class="keyword">Shield Advanced:</span> Enhanced protection, 24/7 DDoS response team, cost protection',
      '<span class="keyword">Protected Resources:</span> ELB, CloudFront, Route 53, Global Accelerator'
    ]
  },
  'waf': {
    title: 'WAF Cheat Sheet',
    items: [
      '<span class="keyword">Web Application Firewall:</span> Protect web applications from common attacks',
      '<span class="keyword">Rules:</span> Create rules to allow, block, or count web requests',
      '<span class="keyword">Managed Rules:</span> Pre-configured rules from AWS and AWS Marketplace',
      '<span class="keyword">Integration:</span> Deploy on CloudFront, ALB, API Gateway, AppSync',
      '<span class="keyword">Conditions:</span> IP addresses, HTTP headers, body, URI strings, SQL injection, XSS'
    ]
  },
  'guardduty': {
    title: 'GuardDuty Cheat Sheet',
    items: [
      '<span class="keyword">Threat Detection:</span> Intelligent threat detection service',
      '<span class="keyword">Data Sources:</span> CloudTrail logs, VPC Flow Logs, DNS logs',
      '<span class="keyword">Findings:</span> Identifies suspicious activity, compromised instances, account compromise',
      '<span class="keyword">Machine Learning:</span> Uses ML and threat intelligence',
      '<span class="keyword">Integration:</span> Integrates with CloudWatch Events, Lambda, SNS'
    ]
  },
  'inspector': {
    title: 'Inspector Cheat Sheet',
    items: [
      '<span class="keyword">Security Assessment:</span> Automated security assessment service',
      '<span class="keyword">EC2 Assessment:</span> Assess EC2 instances for vulnerabilities',
      '<span class="keyword">ECR Assessment:</span> Assess container images in ECR',
      '<span class="keyword">Findings:</span> Categorized by severity (High, Medium, Low, Informational)',
      '<span class="keyword">Reports:</span> Detailed security findings reports'
    ]
  },
  'macie': {
    title: 'Macie Cheat Sheet',
    items: [
      '<span class="keyword">Data Security:</span> Discover and protect sensitive data in S3',
      '<span class="keyword">PII Detection:</span> Automatically discovers personally identifiable information',
      '<span class="keyword">Machine Learning:</span> Uses ML to identify sensitive data',
      '<span class="keyword">Alerts:</span> Sends alerts when sensitive data is found or accessed',
      '<span class="keyword">Compliance:</span> Helps meet compliance requirements (GDPR, HIPAA)'
    ]
  },
  // Monitoring Services
  'cloudwatch': {
    title: 'CloudWatch Cheat Sheet',
    items: [
      '<span class="keyword">Monitoring:</span> Monitor AWS resources and applications',
      '<span class="keyword">Metrics:</span> Collect and track metrics, default metrics every 5 minutes',
      '<span class="keyword">Custom Metrics:</span> Publish custom metrics from applications',
      '<span class="keyword">Logs:</span> Collect, monitor, and store log files',
      '<span class="keyword">Alarms:</span> Monitor metrics and trigger actions',
      '<span class="keyword">Dashboards:</span> Create custom dashboards for visualization',
      '<span class="keyword">Retention:</span> Metrics retained for 15 months, logs indefinitely'
    ]
  },
  'metrics': {
    title: 'CloudWatch Metrics Cheat Sheet',
    items: [
      '<span class="keyword">Namespace:</span> Container for metrics (e.g., AWS/EC2)',
      '<span class="keyword">Dimensions:</span> Name-value pairs that uniquely identify metric',
      '<span class="keyword">Statistics:</span> Min, Max, Sum, Average, SampleCount',
      '<span class="keyword">Percentiles:</span> p50, p90, p95, p99, p99.9',
      '<span class="keyword">Resolution:</span> Standard (1 minute) or High (custom metrics, 1 second)',
      '<span class="keyword">Math Expressions:</span> Create derived metrics using math expressions'
    ]
  },
  'logs': {
    title: 'CloudWatch Logs Cheat Sheet',
    items: [
      '<span class="keyword">Log Groups:</span> Group related log streams together',
      '<span class="keyword">Log Streams:</span> Sequence of log events from same source',
      '<span class="keyword">Retention:</span> Set retention period (1 day to never expire)',
      '<span class="keyword">Log Insights:</span> Query and analyze log data using SQL-like queries',
      '<span class="keyword">Metric Filters:</span> Extract metrics from log events',
      '<span class="keyword">Subscription Filters:</span> Stream logs to Lambda, Kinesis, or Elasticsearch'
    ]
  },
  'alarms': {
    title: 'CloudWatch Alarms Cheat Sheet',
    items: [
      '<span class="keyword">Monitoring:</span> Monitor single metric or math expression',
      '<span class="keyword">States:</span> OK, ALARM, INSUFFICIENT_DATA',
      '<span class="keyword">Actions:</span> SNS notification, Auto Scaling, EC2 action',
      '<span class="keyword">Evaluation Period:</span> Number of periods to evaluate',
      '<span class="keyword">Datapoints to Alarm:</span> Number of datapoints that must breach threshold',
      '<span class="keyword">Missing Data:</span> How to treat missing data points'
    ]
  },
  'cloudtrail': {
    title: 'CloudTrail Cheat Sheet',
    items: [
      '<span class="keyword">API Logging:</span> Logs API calls made to AWS services',
      '<span class="keyword">Event History:</span> Last 90 days of management events',
      '<span class="keyword">Trails:</span> Configuration for logging, can log to S3 and CloudWatch Logs',
      '<span class="keyword">Event Types:</span> Management events (control plane) and Data events (data plane)',
      '<span class="keyword">Encryption:</span> Encrypt log files using KMS',
      '<span class="keyword">Validation:</span> Enable log file validation to detect tampering',
      '<span class="keyword">Multi-Region:</span> Create multi-region trail for all regions'
    ]
  },
  'aws-config': {
    title: 'AWS Config Cheat Sheet',
    items: [
      '<span class="keyword">Compliance:</span> Assess, audit, and evaluate configuration of AWS resources',
      '<span class="keyword">Configuration History:</span> Historical configuration of resources',
      '<span class="keyword">Configuration Snapshots:</span> Point-in-time configuration of resources',
      '<span class="keyword">Rules:</span> Evaluate resource configurations against rules',
      '<span class="keyword">Remediation:</span> Automatically remediate non-compliant resources',
      '<span class="keyword">Conformance Packs:</span> Collection of Config rules and remediation actions'
    ]
  },
  'x-ray': {
    title: 'X-Ray Cheat Sheet',
    items: [
      '<span class="keyword">Distributed Tracing:</span> Trace requests through distributed applications',
      '<span class="keyword">Service Map:</span> Visual map of application architecture',
      '<span class="keyword">Traces:</span> End-to-end trace of requests',
      '<span class="keyword">Segments:</span> Individual service processing time',
      '<span class="keyword">Subsegments:</span> Detailed timing within segments',
      '<span class="keyword">Integration:</span> Works with Lambda, API Gateway, EC2, ECS, Elastic Beanstalk'
    ]
  },
  'trusted-advisor': {
    title: 'Trusted Advisor Cheat Sheet',
    items: [
      '<span class="keyword">Best Practices:</span> Analyzes AWS environment and provides recommendations',
      '<span class="keyword">Categories:</span> Cost Optimization, Performance, Security, Fault Tolerance, Service Limits',
      '<span class="keyword">Basic:</span> Core checks available to all accounts',
      '<span class="keyword">Business/Enterprise:</span> Full access to all checks, programmatic access via API',
      '<span class="keyword">Use Case:</span> Optimize costs, improve security, increase performance'
    ]
  },
  'systems-manager': {
    title: 'Systems Manager Cheat Sheet',
    items: [
      '<span class="keyword">Operations Management:</span> Manage EC2 instances and on-premises systems',
      '<span class="keyword">Parameter Store:</span> Store configuration data and secrets',
      '<span class="keyword">Run Command:</span> Execute commands on instances',
      '<span class="keyword">Patch Manager:</span> Automate patching of instances',
      '<span class="keyword">Session Manager:</span> Secure shell access without SSH keys',
      '<span class="keyword">State Manager:</span> Maintain consistent configuration across instances',
      '<span class="keyword">Inventory:</span> Collect software inventory from instances'
    ]
  },
  'control-tower': {
    title: 'Control Tower Cheat Sheet',
    items: [
      '<span class="keyword">Multi-Account Management:</span> Set up and govern multi-account AWS environment',
      '<span class="keyword">Landing Zone:</span> Pre-configured baseline environment',
      '<span class="keyword">Guardrails:</span> Preventive and detective controls',
      '<span class="keyword">Account Factory:</span> Automate account provisioning',
      '<span class="keyword">Integration:</span> Integrates with Organizations, Config, CloudTrail'
    ]
  },
  // Application Integration
  'sqs': {
    title: 'SQS Cheat Sheet',
    items: [
      '<span class="keyword">Message Queue:</span> Fully managed message queuing service',
      '<span class="keyword">Queue Types:</span> Standard (unlimited throughput, at-least-once delivery) or FIFO (exactly-once, ordering)',
      '<span class="keyword">Visibility Timeout:</span> Time message is hidden after being received',
      '<span class="keyword">Dead Letter Queue:</span> Queue for messages that cannot be processed',
      '<span class="keyword">Long Polling:</span> Reduce empty responses, wait up to 20 seconds',
      '<span class="keyword">Message Retention:</span> Messages retained for up to 14 days',
      '<span class="keyword">Encryption:</span> Server-side encryption using KMS'
    ]
  },
  'sns': {
    title: 'SNS Cheat Sheet',
    items: [
      '<span class="keyword">Pub/Sub Messaging:</span> Fully managed pub/sub messaging service',
      '<span class="keyword">Topics:</span> Communication channels for messages',
      '<span class="keyword">Subscriptions:</span> SQS, Lambda, HTTP/HTTPS, Email, SMS, Mobile Push',
      '<span class="keyword">Fanout:</span> Deliver message to multiple subscribers',
      '<span class="keyword">Filtering:</span> Message filtering at subscription level',
      '<span class="keyword">Encryption:</span> Encrypt messages using KMS',
      '<span class="keyword">Use Case:</span> Notifications, fanout, application integration'
    ]
  },
  'eventbridge': {
    title: 'EventBridge Cheat Sheet',
    items: [
      '<span class="keyword">Event Bus:</span> Serverless event bus for application integration',
      '<span class="keyword">Rules:</span> Route events to targets based on event patterns',
      '<span class="keyword">Targets:</span> Lambda, SQS, SNS, Step Functions, Kinesis, ECS tasks, etc.',
      '<span class="keyword">Event Patterns:</span> JSON-based patterns to match events',
      '<span class="keyword">Custom Event Bus:</span> Create custom event buses for applications',
      '<span class="keyword">Schema Registry:</span> Discover and manage event schemas',
      '<span class="keyword">Use Case:</span> Event-driven architectures, microservices integration'
    ]
  },
  'step-functions': {
    title: 'Step Functions Cheat Sheet',
    items: [
      '<span class="keyword">Workflow Orchestration:</span> Coordinate multiple AWS services into serverless workflows',
      '<span class="keyword">State Machines:</span> Define workflows using JSON',
      '<span class="keyword">States:</span> Task (work), Choice (branching), Wait (delay), Parallel (parallel execution), Fail, Succeed',
      '<span class="keyword">Execution Types:</span> Standard (long-running) or Express (high-volume, short-duration)',
      '<span class="keyword">Visual Workflow:</span> Visual representation of workflow',
      '<span class="keyword">Error Handling:</span> Retry and catch error handling',
      '<span class="keyword">Use Case:</span> Orchestrate Lambda functions, ECS tasks, batch jobs'
    ]
  },
  'api-gateway': {
    title: 'API Gateway Cheat Sheet',
    items: [
      '<span class="keyword">API Management:</span> Fully managed API creation, publishing, and management',
      '<span class="keyword">REST APIs:</span> RESTful APIs, HTTP/HTTPS',
      '<span class="keyword">WebSocket APIs:</span> Real-time two-way communication',
      '<span class="keyword">HTTP APIs:</span> Low-latency, low-cost REST APIs',
      '<span class="keyword">Integration:</span> Lambda, HTTP endpoints, AWS services, Mock',
      '<span class="keyword">Authorization:</span> IAM, Cognito, Lambda authorizer, API key',
      '<span class="keyword">Throttling:</span> Rate limiting and burst limits',
      '<span class="keyword">Caching:</span> Cache API responses',
      '<span class="keyword">Stages:</span> Deploy APIs to stages (dev, prod)',
      '<span class="keyword">Custom Domain:</span> Use custom domain names'
    ]
  },
  'appsync': {
    title: 'AppSync Cheat Sheet',
    items: [
      '<span class="keyword">GraphQL API:</span> Fully managed GraphQL service',
      '<span class="keyword">Real-Time:</span> Real-time subscriptions using WebSocket',
      '<span class="keyword">Data Sources:</span> DynamoDB, Lambda, Elasticsearch, HTTP endpoints',
      '<span class="keyword">Resolvers:</span> Connect GraphQL fields to data sources',
      '<span class="keyword">Authorization:</span> API key, IAM, Cognito, OIDC, Lambda',
      '<span class="keyword">Caching:</span> Response caching at resolver level',
      '<span class="keyword">Use Case:</span> Mobile and web applications, real-time apps'
    ]
  },
  'mq': {
    title: 'MQ Cheat Sheet',
    items: [
      '<span class="keyword">Message Broker:</span> Managed message broker for Apache ActiveMQ and RabbitMQ',
      '<span class="keyword">ActiveMQ:</span> Open-source message broker, JMS support',
      '<span class="keyword">RabbitMQ:</span> Open-source message broker, AMQP support',
      '<span class="keyword">High Availability:</span> Multi-AZ deployment option',
      '<span class="keyword">Use Case:</span> Migrate existing message broker applications to cloud'
    ]
  },
  // Migration Services
  'dms': {
    title: 'DMS Cheat Sheet',
    items: [
      '<span class="keyword">Database Migration:</span> Migrate databases to AWS with minimal downtime',
      '<span class="keyword">Source/Target:</span> Homogeneous (same engine) or heterogeneous (different engines)',
      '<span class="keyword">Replication Instance:</span> EC2 instance that performs migration',
      '<span class="keyword">Endpoints:</span> Source and target database connections',
      '<span class="keyword">Tasks:</span> Migration tasks, full load or CDC (Change Data Capture)',
      '<span class="keyword">CDC:</span> Continuous replication of ongoing changes',
      '<span class="keyword">Use Case:</span> Database migration, continuous replication'
    ]
  },
  'application-migration-service-mgn': {
    title: 'Application Migration Service (MGN) Cheat Sheet',
    items: [
      '<span class="keyword">Server Migration:</span> Lift-and-shift migration of servers to AWS',
      '<span class="keyword">Agent-Based:</span> Install agent on source servers',
      '<span class="keyword">Replication:</span> Continuous replication of servers to AWS',
      '<span class="keyword">Test Launches:</span> Test migrated servers before cutover',
      '<span class="keyword">Cutover:</span> Launch servers in AWS and decommission source',
      '<span class="keyword">Use Case:</span> Migrate physical or virtual servers to AWS'
    ]
  },
  'datasync': {
    title: 'DataSync Cheat Sheet',
    items: [
      '<span class="keyword">Data Transfer:</span> Move data between on-premises and AWS',
      '<span class="keyword">Agent:</span> Install agent on-premises',
      '<span class="keyword">S3/EFS:</span> Transfer to S3 or EFS',
      '<span class="keyword">Incremental:</span> Only transfers changed data',
      '<span class="keyword">Encryption:</span> Encryption in transit',
      '<span class="keyword">Use Case:</span> One-time migration, ongoing sync, data processing pipelines'
    ]
  },
  'transfer-family': {
    title: 'Transfer Family Cheat Sheet',
    items: [
      '<span class="keyword">FTP/SFTP:</span> Fully managed file transfer service',
      '<span class="keyword">Protocols:</span> SFTP, FTPS, FTP',
      '<span class="keyword">Storage:</span> S3 or EFS backend',
      '<span class="keyword">Identity Providers:</span> IAM, custom identity provider, API Gateway',
      '<span class="keyword">Use Case:</span> Replace self-managed FTP servers'
    ]
  },
  'migration-hub': {
    title: 'Migration Hub Cheat Sheet',
    items: [
      '<span class="keyword">Migration Tracking:</span> Track migration progress across AWS and partner tools',
      '<span class="keyword">Applications:</span> Group related servers as applications',
      '<span class="keyword">Migration Tools:</span> Integrates with DMS, Server Migration Service, Application Discovery Service',
      '<span class="keyword">Use Case:</span> Centralized view of migration projects'
    ]
  },
  // Analytics Services
  'glue': {
    title: 'Glue Cheat Sheet',
    items: [
      '<span class="keyword">ETL Service:</span> Fully managed extract, transform, and load service',
      '<span class="keyword">Data Catalog:</span> Central metadata repository',
      '<span class="keyword">Crawlers:</span> Automatically discover schema from data sources',
      '<span class="keyword">Jobs:</span> ETL jobs written in Python or Scala',
      '<span class="keyword">Development Endpoints:</span> Interactive development environment',
      '<span class="keyword">Use Case:</span> Prepare and transform data for analytics'
    ]
  },
  'emr': {
    title: 'EMR Cheat Sheet',
    items: [
      '<span class="keyword">Big Data Platform:</span> Process vast amounts of data using Hadoop, Spark, HBase',
      '<span class="keyword">Cluster:</span> Collection of EC2 instances',
      '<span class="keyword">Node Types:</span> Master, Core (HDFS), Task (compute only)',
      '<span class="keyword">Transient Clusters:</span> Terminate after job completes',
      '<span class="keyword">Spot Instances:</span> Use Spot instances for cost savings',
      '<span class="keyword">Use Case:</span> Big data processing, machine learning, data analytics'
    ]
  },
  'kinesis': {
    title: 'Kinesis Cheat Sheet',
    items: [
      '<span class="keyword">Streaming Data:</span> Platform for streaming data on AWS',
      '<span class="keyword">Kinesis Data Streams:</span> Real-time streaming, 24-hour retention',
      '<span class="keyword">Kinesis Data Firehose:</span> Load streaming data into destinations',
      '<span class="keyword">Kinesis Data Analytics:</span> Analyze streaming data using SQL',
      '<span class="keyword">Shards:</span> Unit of capacity in Data Streams',
      '<span class="keyword">Use Case:</span> Real-time analytics, log aggregation, IoT data'
    ]
  },
  'data-streams': {
    title: 'Kinesis Data Streams Cheat Sheet',
    items: [
      '<span class="keyword">Real-Time Streaming:</span> Collect and process large streams of data records',
      '<span class="keyword">Shards:</span> Unit of capacity, 1 MB/s input, 2 MB/s output',
      '<span class="keyword">Retention:</span> Data retained for 24 hours (up to 7 days)',
      '<span class="keyword">Consumers:</span> Lambda, Kinesis Data Analytics, custom applications',
      '<span class="keyword">Enhanced Fan-Out:</span> Dedicated throughput per consumer',
      '<span class="keyword">Use Case:</span> Real-time analytics, log processing, metrics collection'
    ]
  },
  'data-firehose': {
    title: 'Kinesis Data Firehose Cheat Sheet',
    items: [
      '<span class="keyword">Data Delivery:</span> Load streaming data into destinations',
      '<span class="keyword">Destinations:</span> S3, Redshift, Elasticsearch, Splunk, HTTP endpoint',
      '<span class="keyword">No Shards:</span> Fully managed, no shard management',
      '<span class="keyword">Buffering:</span> Buffer data before delivery',
      '<span class="keyword">Transformation:</span> Transform data using Lambda before delivery',
      '<span class="keyword">Use Case:</span> Load streaming data into data stores'
    ]
  },
  'data-analytics': {
    title: 'Kinesis Data Analytics Cheat Sheet',
    items: [
      '<span class="keyword">Streaming Analytics:</span> Analyze streaming data using SQL',
      '<span class="keyword">SQL Queries:</span> Write SQL queries against streaming data',
      '<span class="keyword">Sources:</span> Kinesis Data Streams or Kinesis Data Firehose',
      '<span class="keyword">Destinations:</span> Kinesis Data Streams, Kinesis Data Firehose, Lambda',
      '<span class="keyword">Use Case:</span> Real-time dashboards, alerting, transformations'
    ]
  },
  'lake-formation': {
    title: 'Lake Formation Cheat Sheet',
    items: [
      '<span class="keyword">Data Lake:</span> Build, secure, and manage data lakes',
      '<span class="keyword">Centralized Permissions:</span> Fine-grained access control',
      '<span class="keyword">Data Catalog:</span> Unified metadata repository',
      '<span class="keyword">ETL:</span> Built-in ETL capabilities',
      '<span class="keyword">Use Case:</span> Centralized data lake management'
    ]
  },
  'opensearch-service': {
    title: 'OpenSearch Service Cheat Sheet',
    items: [
      '<span class="keyword">Search & Analytics:</span> Managed OpenSearch (formerly Elasticsearch) service',
      '<span class="keyword">Full-Text Search:</span> Powerful search capabilities',
      '<span class="keyword">Analytics:</span> Real-time analytics on log data',
      '<span class="keyword">Kibana:</span> Visualization and dashboard tool',
      '<span class="keyword">Use Case:</span> Log analytics, search, real-time monitoring'
    ]
  },
  // Cost Management
  'cost-explorer': {
    title: 'Cost Explorer Cheat Sheet',
    items: [
      '<span class="keyword">Cost Analysis:</span> Visualize, understand, and manage AWS costs',
      '<span class="keyword">Reports:</span> Customizable cost and usage reports',
      '<span class="keyword">Forecasting:</span> Forecast future costs',
      '<span class="keyword">Filters:</span> Filter by service, account, tag, etc.',
      '<span class="keyword">Use Case:</span> Analyze costs, identify cost optimization opportunities'
    ]
  },
  'budgets': {
    title: 'Budgets Cheat Sheet',
    items: [
      '<span class="keyword">Cost Budgets:</span> Set custom cost and usage budgets',
      '<span class="keyword">Alerts:</span> Alert when costs exceed threshold',
      '<span class="keyword">Actions:</span> Automated actions when budget exceeded',
      '<span class="keyword">Types:</span> Cost, Usage, Reservation utilization, Reservation coverage',
      '<span class="keyword">Use Case:</span> Monitor and control AWS spending'
    ]
  },
  'savings-plans': {
    title: 'Savings Plans Cheat Sheet',
    items: [
      '<span class="keyword">Flexible Pricing:</span> Flexible pricing model for compute usage',
      '<span class="keyword">Types:</span> Compute Savings Plans (EC2, Lambda, Fargate) or EC2 Instance Savings Plans',
      '<span class="keyword">Commitment:</span> 1 or 3 year commitment',
      '<span class="keyword">Discount:</span> Up to 72% discount',
      '<span class="keyword">Flexibility:</span> Can change instance families, sizes, regions, OS'
    ]
  },
  'reserved-instances': {
    title: 'Reserved Instances Cheat Sheet',
    items: [
      '<span class="keyword">Cost Savings:</span> Up to 75% discount vs On-Demand',
      '<span class="keyword">Term:</span> 1 or 3 year commitment',
      '<span class="keyword">Payment Options:</span> All Upfront, Partial Upfront, No Upfront',
      '<span class="keyword">Types:</span> Standard (can modify), Convertible (can exchange), Scheduled',
      '<span class="keyword">Scope:</span> Regional or Zonal',
      '<span class="keyword">Use Case:</span> Predictable workloads, cost optimization'
    ]
  },
  'aws-pricing-calculator': {
    title: 'AWS Pricing Calculator Cheat Sheet',
    items: [
      '<span class="keyword">Cost Estimation:</span> Estimate AWS service costs',
      '<span class="keyword">Service Selection:</span> Add services and configure usage',
      '<span class="keyword">Reports:</span> Generate cost estimates',
      '<span class="keyword">Use Case:</span> Plan AWS costs before deployment'
    ]
  },
  // Deployment Services
  'cloudformation': {
    title: 'CloudFormation Cheat Sheet',
    items: [
      '<span class="keyword">Infrastructure as Code:</span> Model and provision AWS resources',
      '<span class="keyword">Templates:</span> JSON or YAML templates describing resources',
      '<span class="keyword">Stacks:</span> Collection of resources created from template',
      '<span class="keyword">Change Sets:</span> Preview changes before executing',
      '<span class="keyword">Stack Sets:</span> Deploy stacks across multiple accounts and regions',
      '<span class="keyword">Drift Detection:</span> Detect configuration drift',
      '<span class="keyword">Use Case:</span> Infrastructure automation, repeatable deployments'
    ]
  },
  'cdk': {
    title: 'CDK Cheat Sheet',
    items: [
      '<span class="keyword">Cloud Development Kit:</span> Define infrastructure using familiar programming languages',
      '<span class="keyword">Languages:</span> TypeScript, Python, Java, C#, Go',
      '<span class="keyword">Constructs:</span> Reusable cloud components',
      '<span class="keyword">Synthesis:</span> Synthesizes to CloudFormation templates',
      '<span class="keyword">Use Case:</span> Infrastructure as code using programming languages'
    ]
  },
  'opsworks': {
    title: 'OpsWorks Cheat Sheet',
    items: [
      '<span class="keyword">Configuration Management:</span> Managed Chef and Puppet',
      '<span class="keyword">Stacks:</span> Collection of resources',
      '<span class="keyword">Layers:</span> Blueprint for instances',
      '<span class="keyword">Apps:</span> Applications to deploy',
      '<span class="keyword">Use Case:</span> Configuration management, application deployment'
    ]
  },
  'codedeploy': {
    title: 'CodeDeploy Cheat Sheet',
    items: [
      '<span class="keyword">Deployment Service:</span> Automate code deployments',
      '<span class="keyword">Deployment Types:</span> In-place or Blue/Green',
      '<span class="keyword">Platforms:</span> EC2/On-premises or Lambda or ECS',
      '<span class="keyword">Apps:</span> Application to deploy',
      '<span class="keyword">Deployment Groups:</span> Set of instances or Lambda functions',
      '<span class="keyword">Deployment Config:</span> Deployment configuration (all at once, rolling, etc.)'
    ]
  },
  'codepipeline': {
    title: 'CodePipeline Cheat Sheet',
    items: [
      '<span class="keyword">CI/CD:</span> Fully managed continuous delivery service',
      '<span class="keyword">Pipelines:</span> Automated release pipelines',
      '<span class="keyword">Stages:</span> Source, Build, Test, Deploy',
      '<span class="keyword">Actions:</span> Tasks within stages',
      '<span class="keyword">Integration:</span> CodeCommit, GitHub, S3, CodeBuild, CodeDeploy, Lambda',
      '<span class="keyword">Use Case:</span> Automate software release process'
    ]
  },
  'codebuild': {
    title: 'CodeBuild Cheat Sheet',
    items: [
      '<span class="keyword">Build Service:</span> Fully managed build service',
      '<span class="keyword">Build Projects:</span> Define build settings',
      '<span class="keyword">Build Spec:</span> YAML file defining build commands',
      '<span class="keyword">Environments:</span> Pre-configured Docker images or custom images',
      '<span class="keyword">Scaling:</span> Automatically scales build capacity',
      '<span class="keyword">Use Case:</span> Compile source code, run tests, produce artifacts'
    ]
  }
};

// Build sidebar navigation
function buildSidebar() {
  const sidebarNav = document.getElementById('sidebarNav');
  let html = '';

  serviceCategories.forEach((category, index) => {
    const categoryKey = category.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    html += `
      <div class="category" data-category="${categoryKey}">
        <div class="category-header" onclick="toggleCategory('${categoryKey}')">
          <span>${category.name}</span>
          <span class="category-toggle">▶</span>
        </div>
        <ul class="service-list">
    `;

    category.services.forEach(service => {
      const serviceKey = getServiceKey(service);
      html += `<li class="service-item" data-service="${serviceKey}">${service}</li>`;
    });

    html += `
        </ul>
      </div>
    `;
  });

  sidebarNav.innerHTML = html;

  // Add click listeners to service items
  const serviceItems = document.querySelectorAll('.service-item');
  serviceItems.forEach(item => {
    item.addEventListener('click', function() {
      const service = this.getAttribute('data-service');
      showService(service);
      
      // Update active state
      serviceItems.forEach(i => i.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Expand first category by default
  if (serviceCategories.length > 0) {
    const firstCategory = document.querySelector('.category');
    if (firstCategory) {
      firstCategory.classList.add('expanded');
      const header = firstCategory.querySelector('.category-header');
      if (header) {
        header.classList.add('active');
        const toggle = header.querySelector('.category-toggle');
        if (toggle) {
          toggle.classList.add('expanded');
        }
      }
    }
  }
}

// Toggle category expansion
function toggleCategory(categoryKey) {
  const category = document.querySelector(`[data-category="${categoryKey}"]`);
  if (!category) return;

  const isExpanded = category.classList.contains('expanded');
  const header = category.querySelector('.category-header');
  const toggle = header.querySelector('.category-toggle');

  if (isExpanded) {
    category.classList.remove('expanded');
    header.classList.remove('active');
    toggle.classList.remove('expanded');
  } else {
    category.classList.add('expanded');
    header.classList.add('active');
    toggle.classList.add('expanded');
  }
}

// Display cheat sheet for selected service
function showService(service) {
  const contentArea = document.getElementById('content');
  const data = cheatSheetData[service];

  if (!data) {
    contentArea.innerHTML = '<div class="welcome-message"><h2>Service not found</h2><p>Cheat sheet content coming soon.</p></div>';
    return;
  }

  // Build HTML content
  let html = `<div class="cheat-sheet"><h2>${data.title}</h2><ul>`;
  
  data.items.forEach(item => {
    html += `<li>${item}</li>`;
  });
  
  html += '</ul></div>';
  
  contentArea.innerHTML = html;
  
  // Scroll to top of content area
  contentArea.scrollTop = 0;
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  buildSidebar();
});
